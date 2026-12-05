angular.module("myApp", ['ngTouch', 'angular-carousel'])
  .controller("mainCtrl", function($scope, $timeout, $document, $window) {
    var GRID_SIZE = 200;
    var FIRST_LANE = 145;
    var LAST_LANE = 149;
    var MOVE_COUNT = 5;
    var audio = new Audio('pew1.mp3');
    var forwardPromise;
    var feverPromise;
    var countdownPromise;
    var reloadPromise;
    var nextTileId = 0;

    $scope.charIndex = 147;
    $scope.sound = $window.localStorage.getItem('sound') === 'true';
    $scope.wipeout = false;
    $scope.youWin = false;
    $scope.bossHp = 100;
    $scope.topScore = Number($window.localStorage.getItem('score')) || 0;
    $scope.lastScore = Number($window.localStorage.getItem('lastscore')) || 0;
    $scope.score = 0;
    $scope.speed = 60;
    $scope.grid = [];

    for (var i = 0; i < GRID_SIZE; i++) {
      $scope.grid.push({
        id: nextTileId++,
        solid: false
      });
    }

    function saveScore() {
      $window.localStorage.setItem('lastscore', $scope.score);
      if ($scope.score > $scope.topScore) {
        $scope.topScore = $scope.score;
        $window.localStorage.setItem('score', $scope.score);
      }
      $scope.lastScore = $scope.score;
    }

    function endGame() {
      if ($scope.wipeout || $scope.youWin) {
        return;
      }

      $scope.wipeout = true;
      $scope.speed = 10000;
      saveScore();
      if (forwardPromise) {
        $timeout.cancel(forwardPromise);
      }
      reloadPromise = $timeout(function() {
        $window.location.reload();
      }, 1000);
    }

    $scope.checkCrash = function() {
      if ($scope.youWin) {
        return;
      }

      if ($scope.bossHp < 1) {
        $scope.feverTime = false;
        $scope.speed = 100000;
        $scope.youWin = true;
        saveScore();
        if (forwardPromise) {
          $timeout.cancel(forwardPromise);
        }
        return;
      }

      var currentTile = $scope.grid[$scope.charIndex];
      if (currentTile && currentTile.solid) {
        endGame();
      }
    };

    $scope.toggleSound = function() {
      $scope.sound = !$scope.sound;
      $window.localStorage.setItem('sound', String($scope.sound));
    };

    function countDownToFever() {
      if ($scope.wipeout || $scope.youWin) {
        $scope.feverCountdown = null;
        return;
      }

      if ($scope.feverCountdown === 1) {
        $scope.feverCountdown = null;
        $scope.feverTime = true;
        $scope.speed = 40;
        return;
      }

      $scope.feverCountdown--;
      countdownPromise = $timeout(countDownToFever, 1000);
    }

    $scope.fever = function() {
      feverPromise = $timeout(function() {
        if ($scope.wipeout || $scope.youWin) {
          return;
        }

        $scope.feverCountdown = 5;
        countdownPromise = $timeout(countDownToFever, 1000);
      }, 120000);
    };

    $scope.forward = function() {
      if ($scope.wipeout || $scope.youWin) {
        return;
      }

      $scope.checkCrash();
      if ($scope.wipeout || $scope.youWin) {
        return;
      }

      forwardPromise = $timeout(function() {
        var shouldPlayAudio = false;

        for (var i = 0; i < MOVE_COUNT; i++) {
          $scope.grid.unshift({
            id: nextTileId++,
            solid: Math.floor(Math.random() * 50) === 49
          });

          shouldPlayAudio = shouldPlayAudio || $scope.grid[0].solid ||
            $scope.grid[1].solid || $scope.grid[2].solid ||
            $scope.grid[3].solid || $scope.grid[4].solid;

          var popped = $scope.grid.pop();
          if (popped.solid) {
            if ($scope.feverTime) {
              $scope.bossDmg = true;
              $scope.bossHp--;
              $timeout(function() {
                $scope.bossDmg = false;
              }, 100);
            }
            $scope.score += 900;
          }
        }

        if ($scope.sound && shouldPlayAudio) {
          audio.play();
        }

        $scope.checkCrash();
        $scope.forward();
      }, $scope.speed);
    };

    $scope.fever();
    $scope.forward();

    function onKeydown(event) {
      $scope.$evalAsync(function() {
        if ($scope.wipeout || $scope.youWin) {
          return;
        }

        var keyCode = event.keyCode;
        if (keyCode === 65 || keyCode === 37) {
          event.preventDefault();
          if ($scope.charIndex > FIRST_LANE) {
            $scope.charIndex--;
            $scope.checkCrash();
          }
        } else if (keyCode === 68 || keyCode === 39) {
          event.preventDefault();
          if ($scope.charIndex < LAST_LANE) {
            $scope.charIndex++;
            $scope.checkCrash();
          }
        } else if (keyCode === 75) {
          $scope.speed = 300;
        }
      });
    }

    $document.on('keydown', onKeydown);

    $scope.$on('$destroy', function() {
      $document.off('keydown', onKeydown);
      $timeout.cancel(forwardPromise);
      $timeout.cancel(feverPromise);
      $timeout.cancel(countdownPromise);
      $timeout.cancel(reloadPromise);
    });
  });
