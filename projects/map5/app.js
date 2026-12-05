var app = angular.module("myApp", ['ngTouch', 'angular-carousel']);

app.controller("mainCtrl", function($scope, $window, $timeout) {
  var MAP_WIDTH = 9;

  $scope.enterFrom = 's';
  $scope.facing = 'n';
  $scope.death = false;
  $scope.originalPlayer = {tile: 'player', solid: false};
  $scope.prepareToBattle = false;
  $scope.persist = '';
  $scope.saveState = null;

  $scope.showMSG = false;
  $scope.msgIndex = 0;
  $scope.msgChunks = [];
  $scope.msg = '';

  $scope.rooms = [
    {
      name: 'room1',
      map: [
        {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'door', door: 'n', solid: false}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: 'shrub', solid: true}, {tile: 'shrub', solid: true}, {tile: 'shrub', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: 'shrub', solid: true}, {tile: 'enemy1', solid: false}, {tile: 'shrub', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'door', door: 'e', solid: false},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: 'shrub', solid: true}, {tile: '', solid: false}, {tile: 'shrub', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: 'shrub', solid: true}, {tile: 'shrub', solid: true}, {tile: 'shrub', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true},
      ],
      northExit: {target: 'room2', active: false, from: 's'},
      eastExit: {target: 'room4', active: false, from: 'w'},
    },
    {
      name: 'room2',
      map: [
        {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'sign', msg: 'Its a sign, signs have text on them*This one says "Hello".', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'door', door: 'e', solid: false},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'door', door: 's', solid: false}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true},
      ],
      eastExit: {target: 'room3', active: false, from: 'w'},
      southExit: {target: 'room1', active: false, from: 'n'}
    },
    {
      name: 'room3',
      map: [
        {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'door', door: 'n', solid: false}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: 'pillar', msg:'A strange pillar with carved runes along the base. Wonder what its for', solid: true}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'door', door: 'w', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'door', door: 's', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true},
      ],
      westExit: {target: 'room2', active: false, from: 'e'},
      southExit: {target: 'room4', active: false, from: 'n'},
      northExit: {target: 'room5', active: false, from: 's'}
    },
    {
      name: 'room4',
      map: [
        {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'door', door: 'n', solid: false}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: 'hole', solid: true}, {tile: 'hole', solid: true}, {tile: 'hole', solid: true}, {tile: '', solid: false}, {tile: 'hole', solid: true}, {tile: 'hole', solid: true}, {tile: 'hole', solid: true}, {tile: 'wall', solid: true},
        {tile: 'door', door: 'w', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true},
      ],
      westExit: {target: 'room1', active: false, from: 'e'},
      northExit: {target: 'room3', active: false, from: 's'}
    },
    {
      name: 'room5',
      map: [
        {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: false}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: 'pillar', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'pillar', solid: true}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'enemy1', msg:'Hello there!*As you can see im a bird*KA-KAAAW!!*Have you seen my friend Kevin?', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: 'pillar', solid: true}, {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: 'wall', solid: true}, {tile: 'pillar', solid: true}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: '', solid: false}, {tile: 'wall', solid: true},
        {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'door', door: 's', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true}, {tile: 'wall', solid: true},
      ],
      southExit: {target: 'room3', active: false, from: 'n'}
    }
  ];

  var aiPromise = null;

  function findTile(tileName) {
    if (!$scope.currentRoom) {
      return -1;
    }
    return $scope.currentRoom.map.findIndex(function(tile) {
      return tile.tile === tileName;
    });
  }

  function getOriginalRoom() {
    for (var i = 0; i < $scope.rooms.length; i++) {
      if ($scope.rooms[i].name === $scope.currentRoom.name) {
        return $scope.rooms[i];
      }
    }
    return null;
  }

  function stopAI() {
    if (aiPromise) {
      $timeout.cancel(aiPromise);
      aiPromise = null;
    }
  }

  $scope.AI = function(dir) {
    dir = dir === 'w' ? 'w' : 'e';
    stopAI();
    aiPromise = $timeout(function moveEnemy() {
      var enemyIndex = findTile('enemy1');
      if (enemyIndex === -1) {
        aiPromise = null;
        return;
      }

      var step = dir === 'e' ? 1 : -1;
      var nextIndex = enemyIndex + step;
      var nextTile = $scope.currentRoom.map[nextIndex];
      if (!nextTile || nextTile.solid || nextTile.tile === 'player') {
        dir = dir === 'e' ? 'w' : 'e';
        nextIndex = enemyIndex + (dir === 'e' ? 1 : -1);
        nextTile = $scope.currentRoom.map[nextIndex];
      }

      if (nextTile && !nextTile.solid && nextTile.tile !== 'player') {
        $scope.currentRoom.map[enemyIndex] = {tile: '', solid: false};
        $scope.currentRoom.map[nextIndex] = {tile: 'enemy1', solid: false};
      }

      aiPromise = $timeout(moveEnemy, 700);
    }, 700);
  };

  $scope.save = function() {
    $scope.saveState = angular.copy($scope.currentRoom);
  };

  $scope.load = function() {
    if (!$scope.saveState) {
      return;
    }
    $scope.death = false;
    $scope.showMSG = false;
    $scope.msgIndex = 0;
    $scope.msg = '';
    $scope.currentRoom = angular.copy($scope.saveState);
  };

  $scope.battleTrigger = function() {
    $scope.prepareToBattle = true;
    $timeout(function() {
      $window.localStorage.setItem('saveState', JSON.stringify($scope.currentRoom));
      $window.document.location.replace('battle.html');
    }, 1000);
  };

  $scope.init = function() {
    var prevState = $window.localStorage.getItem('saveState');
    if (!prevState) {
      $scope.currentRoom = angular.copy($scope.rooms[0]);
      $scope.currentRoom.map[42] = angular.copy($scope.originalPlayer);
      $scope.save();
    } else {
      try {
        $scope.currentRoom = JSON.parse(prevState);
      } catch (error) {
        $window.localStorage.removeItem('saveState');
        $scope.currentRoom = angular.copy($scope.rooms[0]);
        $scope.currentRoom.map[42] = angular.copy($scope.originalPlayer);
        $scope.save();
      }
      $scope.saveState = angular.copy($scope.currentRoom);
      $scope.death = false;
      $scope.showMSG = false;
    }
  };
  $scope.init();

  $scope.roomChange = function(exit) {
    stopAI();
    var targetRoom = $scope.rooms.find(function(room) {
      return room.name === exit.target;
    });
    if (!targetRoom) {
      return;
    }

    $scope.currentRoom = angular.copy(targetRoom);
    for (var i = 0; i < $scope.currentRoom.map.length; i++) {
      if ($scope.currentRoom.map[i].door === exit.from) {
        $scope.currentRoom.map[i] = angular.copy($scope.originalPlayer);
        break;
      }
    }
  };

  $scope.cleanupDupePlayers = function() {
    var playerIndex = -1;
    for (var i = 0; i < $scope.currentRoom.map.length; i++) {
      if ($scope.currentRoom.map[i].tile === 'player') {
        if (playerIndex !== -1) {
          $scope.currentRoom.map[playerIndex] = {tile: '', solid: false};
        }
        playerIndex = i;
      }
    }
  };

  function getOffset(facing) {
    return {
      n: -MAP_WIDTH,
      e: 1,
      s: MAP_WIDTH,
      w: -1
    }[facing];
  }

  function isWithinRow(playerIndex, targetIndex, facing) {
    if (facing === 'e' || facing === 'w') {
      return Math.floor(playerIndex / MAP_WIDTH) === Math.floor(targetIndex / MAP_WIDTH);
    }
    return targetIndex >= 0 && targetIndex < $scope.currentRoom.map.length;
  }

  function movePlayer(facing) {
    if ($scope.showMSG || $scope.death) {
      return;
    }

    $scope.cleanupDupePlayers();
    var playerIndex = findTile('player');
    if (playerIndex === -1) {
      return;
    }

    $scope.facing = facing;
    var targetIndex = playerIndex + getOffset(facing);
    if (!isWithinRow(playerIndex, targetIndex, facing)) {
      return;
    }

    var targetTile = $scope.currentRoom.map[targetIndex];
    if (!targetTile) {
      return;
    }

    var exitName = {n: 'northExit', e: 'eastExit', s: 'southExit', w: 'westExit'}[facing];
    if (targetTile.door && $scope.currentRoom[exitName]) {
      $scope.roomChange($scope.currentRoom[exitName]);
      return;
    }

    if (!targetTile.solid) {
      var originalRoom = getOriginalRoom();
      $scope.currentRoom.map[playerIndex] = originalRoom ? angular.copy(originalRoom.map[playerIndex]) : {tile: '', solid: false};
      $scope.persist = originalRoom && originalRoom.map[targetIndex].persist ? originalRoom.map[targetIndex].persist : '';
      $scope.currentRoom.map[targetIndex] = angular.copy($scope.originalPlayer);
      $scope.death = !!(originalRoom && originalRoom.map[targetIndex].tile === 'hole');
    }
  }

  function interact() {
    var playerIndex = findTile('player');
    if (playerIndex === -1) {
      return;
    }
    var targetIndex = playerIndex + getOffset($scope.facing);
    var targetTile = $scope.currentRoom.map[targetIndex];
    if (!targetTile) {
      return;
    }

    if ($scope.showMSG) {
      if ($scope.msgIndex < $scope.msgChunks.length) {
        $scope.msg = $scope.msgChunks[$scope.msgIndex];
        $scope.msgIndex++;
      } else {
        $scope.showMSG = false;
        $scope.msg = '';
        $scope.msgChunks = [];
        $scope.msgIndex = 0;
      }
      return;
    }

    if (targetTile.msg) {
      $scope.msgChunks = targetTile.msg.split('*');
      $scope.msg = $scope.msgChunks[0];
      $scope.msgIndex = 1;
      $scope.showMSG = true;
    }
  }

  function handleKeyUp(event) {
    var movementKeys = {
      ArrowRight: 'e',
      ArrowLeft: 'w',
      ArrowUp: 'n',
      ArrowDown: 's'
    };

    if (movementKeys[event.key]) {
      movePlayer(movementKeys[event.key]);
    } else if (event.key === 'Enter') {
      interact();
    } else if (event.key === '0') {
      $scope.battleTrigger();
    }

    $scope.$evalAsync();
  }

  angular.element($window).on('keyup', handleKeyUp);
  $scope.$on('$destroy', function() {
    angular.element($window).off('keyup', handleKeyUp);
    stopAI();
  });
});
