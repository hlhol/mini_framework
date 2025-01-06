const eventRegistry = new Map();

export function addEvent(element, event, handler) {
    // Create a unique identifier for this element-event-handler combination
    const handlerId = Symbol();
    
    if (!eventRegistry.has(event)) {
        eventRegistry.set(event, []);
    }
    
    // Store handler reference with Symbol key
    eventRegistry.get(event).push({ element, handlerId, handler });
    
    // Return handlerId for removal
    return handlerId;
}

export function removeEvent(element, event, handlerId) {
    if (!eventRegistry.has(event)) return;
    
    const handlers = eventRegistry.get(event);
    const index = handlers.findIndex(h => h.element === element && h.handlerId === handlerId);
    
    if (index !== -1) {
        handlers.splice(index, 1);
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