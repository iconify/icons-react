import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/etdum4b0n.css';
import '../../css/u/u7c4du40q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="etdum4b0n"/><path class="u7c4du40q"/></g>`,
		"fallback": "fmicon:messenger-twotone",
	});
}

export default Component;
