var app = angular.module("myApp", []);
app.controller("mainCtrl", function ($scope, $timeout) {
  $scope.form = {};
  $scope.order = [];
  $scope.dice = "Ready to roll";
  $scope.diceArr = [];
  $scope.modifier = 0;
  $scope.modifierA = 0;
  $scope.modifierS = 0;

  $scope.addToOrder = function () {
    if ($scope.form.name && $scope.form.ini) {
      $scope.order.push($scope.form);
      $scope.form = {};
      document.getElementById("myTextField").focus();
    }
  };

  $scope.ping = function () {
    $scope.pinging = true;
    $timeout(function () {
      $scope.pinging = false;
    }, 500);
  };

  $scope.pickCombatant = function () {

    for (let i = 0; i < $scope.order.length; i++) {
      const element = $scope.order[i].picked = false;

    }

    $scope.order[Math.floor(Math.random() * $scope.order.length)].picked = true;
  };

  $scope.setMods = function (item) {
    const error = " (✕ mods)";
    const active = " (✓ mods)";
    const clearModMessage = function (name) {
      return (name || "").replace(/ \((?:✓ mods|✕ mods)\)$/g, "");
    };

    for (let i = 0; i < $scope.order.length; i++) {
      $scope.order[i].name = clearModMessage($scope.order[i].name);
    }

    const atkMod = Number(item.atkMod);
    const spellMod = Number(item.spellMod);
    const hasValidMods = item.atkMod !== undefined &&
      item.atkMod !== null &&
      item.spellMod !== undefined &&
      item.spellMod !== null &&
      Number.isFinite(atkMod) &&
      Number.isFinite(spellMod);

    if (hasValidMods) {
      item.name = clearModMessage(item.name) + active;
      $scope.modifierA = atkMod;
      $scope.modifierS = spellMod;
    } else {
      item.name = clearModMessage(item.name) + error;
      $scope.modifierA = 0;
      $scope.modifierS = 0;
    }
  };


  $scope.parsePasteDump = function () {
    let output = [];
    const lines = $scope.pasteDump.split(/\r?\n/);
    let current = null;
    let awaitingInitiative = false;
    let pendingName = "";

    const getLabelValue = function (line, label) {
      const match = line.match(new RegExp("^\\s*" + label + "\\s*:\\s*(.*)$", "i"));
      return match ? match[1].trim() : null;
    };

    const parseInteger = function (value) {
      const parsed = parseInt(value, 10);
      return Number.isNaN(parsed) ? undefined : parsed;
    };

    const parseInitiative = function (value) {
      if (value.includes("*")) {
        const offset = parseInteger(value.replace("*", "").trim());
        return offset === undefined
          ? undefined
          : Math.floor(Math.random() * 20 + 1) + offset;
      }

      const parentheticalResult = value.match(/\((-?\d+)\)\s*$/);
      if (parentheticalResult) {
        return parseInteger(parentheticalResult[1]);
      }

      if (/^[+-]?\d+(?:\s*[+-]\s*\d+)+$/.test(value)) {
        return value.match(/[+-]?\d+/g)
          .map(function (part) { return parseInt(part, 10); })
          .reduce(function (total, part) { return total + part; }, 0);
      }

      return parseInteger(value);
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (/initiative\s*:\s*roll/i.test(line)) {
        current = {};
        if (pendingName) current.name = pendingName;
        pendingName = "";
        output.push(current);
        awaitingInitiative = true;
        continue;
      }

      if (!line) continue;

      const name = getLabelValue(line, "Name");
      if (name !== null) {
        if (current && awaitingInitiative) {
          current.name = name;
        } else {
          pendingName = name;
        }
        continue;
      }

      if (!current) {
        if (!line.includes(":")) pendingName = line;
        continue;
      }

      const hp = getLabelValue(line, "HP");
      const ac = getLabelValue(line, "AC");
      const mods = getLabelValue(line, "modA-S");
      const initiative = getLabelValue(line, "Ini(?:tiative)?(?:\\s*\\([^)]*\\))?");

      if (hp !== null) {
        const value = parseInteger(hp);
        if (value !== undefined) current.hp = value;
      } else if (ac !== null) {
        const value = parseInteger(ac);
        if (value !== undefined) current.ac = value;
      } else if (mods !== null) {
        const values = mods.split("/");
        const atkMod = parseInteger(values[0]);
        const spellMod = parseInteger(values[1] || "");
        if (atkMod !== undefined) current.atkMod = atkMod;
        if (spellMod !== undefined) current.spellMod = spellMod;
      } else if (initiative !== null) {
        const value = parseInitiative(initiative);
        if (value !== undefined) current.ini = value;
        awaitingInitiative = false;
      } else if (awaitingInitiative) {
        const value = parseInitiative(line);
        if (value !== undefined) {
          current.ini = value;
          awaitingInitiative = false;
        } else if (!line.includes(":")) {
        pendingName = line;
        }
      } else if (!line.includes(":")) {
        pendingName = line;
      }
    }

    $scope.order.push.apply($scope.order, output);
    $scope.pasteDump = undefined;
  };

  $scope.clear = function () {
    $scope.form = {};
    $scope.order = [];
  };

  $scope.wizard = [
    "It is certain",
    "It is decidedly so",
    "Without a doubt",
    "Yes definitely",
    "Count on it",
    "As I see it, yes",
    "Most likely",
    "Outlook good",
    "Yes",
    "Signs point to yes",
    "Dont count on it",
    "My reply is no",
    "My sources say no",
    "Outlook not so good",
    "Very doubtful",
  ];
  $scope.wizardSaid;
  $scope.wizardSays = function () {
    $scope.wizardSaid =
      $scope.wizard[Math.floor(Math.random() * $scope.wizard.length)];
  };

  $scope.numDice = 1;

  function dice(sides) {
    return Math.floor(Math.random() * sides + 1);
  }

  $scope.roll = function (sides, fixedMod) {
    $scope.dice = 0;
    $scope.diceArr = [];
    $scope.diceTot = 0;
    $scope.mobResult = 0;

    const internalMod = fixedMod ? fixedMod : $scope.modifier;

    let t = 0;

    if ($scope.numDice > 1) {
      for (let index = 0; index < $scope.numDice; index++) {
        let flatRoll = dice(sides);
        let modRoll = parseInt(flatRoll) + parseInt(internalMod);
        let ding = {
          val: `${flatRoll} ${internalMod > 0 ? '+' + internalMod + ' = ' : ''} `,
          res: modRoll,
          id: new Date(),
        };
        t = t + modRoll;
        $scope.diceTot = t;

        $scope.diceArr.push(ding);
      }
    } else {
      let flatRoll = dice(sides);
      let modRoll = parseInt(flatRoll) + parseInt(internalMod);
      $scope.diceTot = `${flatRoll} ${internalMod > 0 ? '+' + internalMod + ' = ' + modRoll : ''} `;
    }
  };
});
