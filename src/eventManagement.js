const eventRegistry = new Map();

export function addEvent(element, event, handler) {
    // Create a unique identifier for this element-event-handler combination
    const handlerId = Symbol();
    
    if (!eventRegistry.has(event)) {
        eventRegistry.set(event, new Map());
    }
    
    // Store with element reference as key for better lookup
    const eventMap = eventRegistry.get(event);
    if (!eventMap.has(element)) {
        eventMap.set(element, new Map());
    }
    
    // Custom event handling with delegation support
    const customHandler = (e) => {
        // Support event delegation by checking if target is or is contained within element
        if (element.contains(e.target) || e.target === element) {
            handler.call(element, e);
        }
    };

    // Store handler reference with Symbol key
    eventMap.get(element).set(handlerId, { handler, customHandler });
    element.addEventListener(event, customHandler);
    
    // Return handlerId for removal
    return handlerId;
}

export function removeEvent(element, event, handlerId) {
    if (!eventRegistry.has(event)) return;
    
    const eventMap = eventRegistry.get(event);
    if (!eventMap.has(element)) return;
    
    const handlers = eventMap.get(element);
    const handlerData = handlers.get(handlerId);
    
    if (handlerData) {
        element.removeEventListener(event, handlerData.customHandler);
        handlers.delete(handlerId);
        
        // Cleanup if no more handlers for this element
        if (handlers.size === 0) {
            eventMap.delete(element);
        }
    }
}

export function triggerEvent(event, detail) {
    if (eventRegistry.has(event)) {
        eventRegistry.get(event).forEach(({ element, handler }) => {
            const customEvent = new CustomEvent(event, { detail });
            handler.call(element, customEvent);
        });
    }
} 