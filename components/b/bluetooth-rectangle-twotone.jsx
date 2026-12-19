import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/ujzdm6bmt.css';
import '../../css/s/sx1i-hblh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ujzdm6bmt"/><path class="sx1i-hblh"/></g>`,
		"fallback": "fmicon:bluetooth-rectangle-twotone",
	});
}

export default Component;
