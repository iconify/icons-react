import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.zy_q9xjov {
  fill: currentColor;
  d: path("M4.5 11a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9m2.354 2.646a.5.5 0 0 0-.708 0L3.5 16.293l-.646-.646a.5.5 0 1 0-.708.707l1 1a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0 0-.707M16.99 7.762A3 3 0 0 1 18 10v2a5 5 0 0 1-5 5H9.792q.137-.484.185-1h3.022a4 4 0 0 0 4-4V8q0-.12-.008-.24M6.88 3a2 2 0 0 1 1.414.586L9.707 5H13a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H9.977a5.5 5.5 0 0 0-.185-1H13a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H9.707L8.293 7.414A2 2 0 0 1 6.879 8H3v2.208q-.524.149-1 .393V6a3 3 0 0 1 3-3zM5 4a2 2 0 0 0-2 2v1h3.879a1 1 0 0 0 .707-.293L8.793 5.5L7.586 4.293A1 1 0 0 0 6.879 4z");
}
</style><path class="zy_q9xjov"/>`,
		"fallback": "fluent:folder-multiple-checkmark-20-regular",
	});
}

export default Component;
