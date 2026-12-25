(function () {
  document.documentElement.classList.add("js");

  var tablist = document.querySelector(".cakes__thumbs");
  if (!tablist) {
    return;
  }

  var tabs = Array.prototype.slice.call(tablist.querySelectorAll("[role='tab']"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".cakes__item"));

  function selectTab(nextTab) {
    tabs.forEach(function (tab) {
      var selected = tab === nextTab;
      var panel = document.getElementById(tab.getAttribute("aria-controls"));
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      if (!panel) {
        return;
      }
      panel.classList.toggle("is-active", selected);
      if (selected) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "");
      }
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      selectTab(tab);
    });
  });

  tablist.addEventListener("keydown", function (event) {
    var currentIndex = tabs.indexOf(document.activeElement);
    if (currentIndex < 0) {
      return;
    }

    var nextIndex = currentIndex;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else {
      return;
    }

    event.preventDefault();
    tabs[nextIndex].focus();
    selectTab(tabs[nextIndex]);
  });
})();
