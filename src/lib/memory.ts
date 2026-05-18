let memory: any = {
  lastIntent: null,
  orderId: null
};

export function updateMemory(intent: string, entities: any = {}) {

  memory.lastIntent = intent;

  if (entities.orderId)
    memory.orderId = entities.orderId;

}

export function getMemory() {
  return memory;
}