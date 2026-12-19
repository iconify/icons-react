import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qwbfbjbir.css';
import '../../css/t/toxpk58yy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="qwbfbjbir"/><path class="toxpk58yy"/></g>`,
		"fallback": "fmicon:dash-dash",
	});
}

export default Component;
