export function addEvent(element, event, handler) {
    element.addEventListener(event, handler);
  }
  
  export function removeEvent(element, event, handler) {
    element.removeEventListener(event, handler);
}
