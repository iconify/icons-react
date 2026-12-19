import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/z/zimicvbvp.css';
import '../../css/n/n0yevjf0d.css';
import '../../css/h/he2dzd4fd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="zimicvbvp"/><path class="n0yevjf0d"/><path class="he2dzd4fd"/></g>`,
		"fallback": "fmicon:wing-wing-broken",
	});
}

export default Component;
