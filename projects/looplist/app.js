var app = angular.module("myApp", ['ngTouch', 'ngAnimate']); app.controller("mainCtrl", function ($scope, $document, $timeout) {

    $scope.items = [
        {
            id: 1,
            name: "Kuma",
            styleIndex: 0,
            avatar: "https://p325k7wa.twic.pics/high/tekken/tekken-8/02-characters/new-gallery/Wide/Kuma_new.png?twic=v1/resize=850/step=10/quality=80"
        },
        {
            id: 2,
            styleIndex: 0,
            name: "Kazuya Mishima",
            avatar: "https://p325k7wa.twic.pics/high/tekken/tekken-8/02-characters/new-gallery/Wide/Kazuya-Mishima_new.png?twic=v1/resize=750/step=10/quality=80"
        },
        {
            id: 3,
            styleIndex: 0,
            name: "Leroy Smith",
            avatar: "https://p325k7wa.twic.pics/high/tekken/tekken-8/02-characters/new-gallery/Wide/Leroy-Smith_new.png?twic=v1/resize=750/step=10/quality=80"
        },
        {
            id: 4,
            styleIndex: 0,
            name: "Jack-8",
            avatar: "https://p325k7wa.twic.pics/high/tekken/tekken-8/02-characters/new-gallery/Wide/Jack-8_new.png?twic=v1/resize=850/step=10/quality=80"
        },
        {
            id: 5,
            styleIndex: 0,
            name: "Sergei Dragunov",
            avatar: "https://p325k7wa.twic.pics/high/tekken/tekken-8/02-characters/new-gallery/Wide/Sergei-Dragunov_new.png?twic=v1/resize=850/step=10/quality=80"
        },
        {
            id: 6,
            styleIndex: 0,
            name: "Shaheen",
            avatar: "https://p325k7wa.twic.pics/high/tekken/tekken-8/02-characters/new-gallery/Wide/Shaheen_new.png?twic=v1/resize=850/step=10/quality=80"
        },
        {
            id: 7,
            styleIndex: 0,
            name: "Nina Williams",
            avatar: "https://p325k7wa.twic.pics/high/tekken/tekken-8/02-characters/new-gallery/Wide/Nina-Williams_new.png?twic=v1/resize=850/step=10/quality=80"
        },
        {
            id: 8,
            styleIndex: 0,
            name: "Ling Xiaoyu",
            avatar: "https://p325k7wa.twic.pics/high/tekken/tekken-8/02-characters/new-gallery/Wide/Ling-Xiaoyu_new.png?twic=v1/resize=850/step=10/quality=80"
        },
        {
            id: 9,
            styleIndex: 0,
            name: "JIN",
            avatar: "https://p325k7wa.twic.pics/high/tekken/tekken-8/02-characters/new-gallery/Wide/JIN_new.png?twic=v1/resize=850/step=10/quality=80"
        },
        {
            id: 10,
            styleIndex: 0,
            name: "Raven",
            avatar: "https://p325k7wa.twic.pics/high/tekken/tekken-8/02-characters/new-gallery/Wide/Raven_new.png?twic=v1/resize=850/step=10/quality=80"
        },
        {
            id: 11,
            styleIndex: 0,
            name: "???",
            disabled: true,
            avatar: "https://p325k7wa.twic.pics/high/tekken/tekken-8/02-characters/new-gallery/Wide/Raven_new.png?twic=v1/resize=850/step=10/quality=80"
        },
        {
            id: 12,
            styleIndex: 0,
            name: "???",
            disabled: true,
            avatar: "https://p325k7wa.twic.pics/high/tekken/tekken-8/02-characters/new-gallery/Wide/Raven_new.png?twic=v1/resize=850/step=10/quality=80"
        },
        {
            id: 13,
            styleIndex: 0,
            name: "???",
            disabled: true,
            avatar: "https://p325k7wa.twic.pics/high/tekken/tekken-8/02-characters/new-gallery/Wide/Raven_new.png?twic=v1/resize=850/step=10/quality=80"
        }
    ];

    $scope.items.sort(function (a, b) {
        return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
    });

    $scope.currentIndex = $scope.items.findIndex(function (item) {
        return !item.disabled;
    });
    $scope.selectedItem = null;

    $scope.nextItem = function () {
        $scope.nextGlow = true;
        if ($scope.selectedItem !== null) {
            let errorSound = new Audio('error.mp3');
            errorSound.play();
            $timeout(function () {
                $scope.nextGlow = false;
            }, 100);
            return;
        }

        let selectSound = new Audio('select.mp3');
        selectSound.play();
        $scope.nextGlow = true;
        $timeout(function () {
            $scope.nextGlow = false;
            if ($scope.selectedItem === null) {
                $scope.currentIndex = ($scope.currentIndex + 1) % $scope.items.length;
            }
        }, 100);
    };

    $scope.prevItem = function () {
        $scope.prevGlow = true;
        if ($scope.selectedItem !== null) {
            let errorSound = new Audio('error.mp3');
            errorSound.play();
            $timeout(function () {
                $scope.prevGlow = false;
            }, 100);
            return;
        }
        let selectSound = new Audio('select.mp3');
        selectSound.play();

        $timeout(function () {
            $scope.prevGlow = false;
            if ($scope.selectedItem === null) {
                $scope.currentIndex = ($scope.currentIndex - 1 + $scope.items.length) % $scope.items.length;
            }
        }, 100);
    };

    $scope.selectItem = function () {
        let confirmSound = new Audio('confirm.mp3');
        let errorSound = new Audio('error.mp3');

        if ($scope.items[$scope.currentIndex].disabled) {
            errorSound.play();
            return;
        }
        if ($scope.selectedItem === $scope.items[$scope.currentIndex].id) {
            $scope.selectedItem = null;
            confirmSound.play();
            return;
        } else if ($scope.selectedItem === null) {
            $scope.selectedItem = $scope.items[$scope.currentIndex].id;
            confirmSound.play();
            return;
        }
    }

    $document.bind('keydown', function (e) {
        if ((e.keyCode === 38 || e.keyCode === 87)) {
            //up
            $scope.$apply(function () {
                $scope.prevItem();
            });
        } else if ((e.keyCode === 40 || e.keyCode === 83)) {
            //down
            $scope.$apply(function () {
                $scope.nextItem();
            });
        } else if (e.keyCode === 13 || e.keyCode === 32) {
            let target = e.target;
            while (target && target !== $document[0]) {
                if (target.tagName === 'BUTTON') {
                    return;
                }
                target = target.parentNode;
            }
            //enter or space
            $scope.$apply(function () {
                $scope.selectItem();
            });
        }
        else if (e.keyCode === 39 || e.keyCode === 68) {
            //right
            $scope.$apply(function () {
                let currentItem = $scope.items[$scope.currentIndex];
                if (currentItem.styleIndex < 3) {
                    currentItem.styleIndex++;
                } else {
                    currentItem.styleIndex = 0;
                }
            });
        }
        else if (e.keyCode === 37 || e.keyCode === 65) {
            //left
            $scope.$apply(function () {
                let currentItem = $scope.items[$scope.currentIndex];
                if (currentItem.styleIndex > 0) {
                    currentItem.styleIndex--;
                } else {
                    currentItem.styleIndex = 3;
                }
            });
        }
    });

});
//['ngTouch', 'angular-carousel']
