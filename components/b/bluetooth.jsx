import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gowvn-b1r.css';
import '../../css/j/j1n_b7bmm.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="gowvn-b1r"/><path class="j1n_b7bmm"/></g>`,
		"fallback": "kubai-duotone:bluetooth",
	});
}

export default Component;
