export function updateNode(tree, nodeId, updateFn) {
  return tree.map(item => {
    if (item.id === nodeId) {
      return updateFn(item);
    }

    if (item.children) {
      return { 
        
        ...item, 
        children: updateNode(item.children, nodeId, updateFn) 
      };
    }

    return item;
  });
}

export function deleteNode(tree, nodeId) {

  return tree
    .filter(item => item.id !== nodeId)
    .map(item => ({
      ...item,
      children: item.children ? deleteNode(item.children, nodeId) : []

    }));
}
