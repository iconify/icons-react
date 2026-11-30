import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/z56wqh2_m.css';
import '../../css/e/e0-pev2xa.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="z56wqh2_m"/><path transform="translate(-.664 -.664)scale(1.083)" class="e0-pev2xa"/></g>`,
		"fallback": "kubai-duotone:mouse-pointer-click",
	});
}

export default Component;
