import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/uf991hbmy.css';
import '../../css/g/grggzrb2h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="uf991hbmy"/><path class="grggzrb2h"/></g>`,
		"fallback": "fmicon:bluetooth-broken",
	});
}

export default Component;
