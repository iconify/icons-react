import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/flmz9m9tk.css';
import '../../css/a/aw-w_ibll.css';
import '../../css/b/bti6xigun.css';
import '../../css/e/eaffw_gpc.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGh733mdyL" clipPathUnits="userSpaceOnUse"><path class="flmz9m9tk"/></clipPath></defs><path transform="translate(-.664 -.664)scale(1.083)" class="aw-w_ibll"/><g clip-path="url(#SVGh733mdyL)" transform="translate(-.664 -.664)scale(1.083)"><path class="bti6xigun"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="eaffw_gpc"/></g>`,
		"fallback": "kubai-duotone:birdhouse",
	});
}

export default Component;
