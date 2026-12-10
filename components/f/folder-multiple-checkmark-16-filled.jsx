import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.l-e1hbcym {
  fill: currentColor;
  d: path("M4.5 7a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9m2.354 2.646a.5.5 0 0 0-.708 0L3.5 12.293l-.646-.646a.5.5 0 1 0-.708.707l1 1a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0 0-.708M15 5c.607.456 1 1.182 1 2v1.5a4.5 4.5 0 0 1-4.5 4.5H9.792q.137-.483.185-1H11.5A3.5 3.5 0 0 0 15 8.5zm-3.5-2.5A2.5 2.5 0 0 1 14 5v3.5a2.5 2.5 0 0 1-2.5 2.5H9.977A5.5 5.5 0 0 0 2 6.6V5h4.086a1.5 1.5 0 0 0 1.06-.44L9.207 2.5zM6.086 1a1.5 1.5 0 0 1 1.06.44L8 2.292l-1.56 1.56A.5.5 0 0 1 6.085 4H2v-.5A2.5 2.5 0 0 1 4.5 1z");
}
</style><path class="l-e1hbcym"/>`,
		"fallback": "fluent:folder-multiple-checkmark-16-filled",
	});
}

export default Component;
