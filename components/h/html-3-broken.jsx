import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/k/kqh7oncbm.css';
import '../../css/j/jo72pachk.css';
import '../../css/m/m6wo9ubvj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="kqh7oncbm"/><path class="jo72pachk"/><path class="m6wo9ubvj"/></g>`,
		"fallback": "fmicon:html-3-broken",
	});
}

export default Component;
