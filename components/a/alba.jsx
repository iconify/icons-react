import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bkcecdd7k.css';
import '../../css/a/az6-v1uob.css';

const viewBox = {"width":1061,"height":834};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="bkcecdd7k"/><path class="az6-v1uob"/></g>`,
		"fallback": "thesvg-color:alba",
	});
}

export default Component;
