import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/b1eudf2vg.css';
import '../../css/u/ujmuu3btx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="b1eudf2vg"/><path class="ujmuu3btx"/></g>`,
		"fallback": "fmicon:planet-bold",
	});
}

export default Component;
