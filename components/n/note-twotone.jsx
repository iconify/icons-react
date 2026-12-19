import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m2q5b8bds.css';
import '../../css/r/ry34b0v8g.css';
import '../../css/k/k_0ky-x3h.css';
import '../../css/p/pmt5232hc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m2q5b8bds"/><path class="ry34b0v8g"/><path class="k_0ky-x3h"/><path class="pmt5232hc"/></g>`,
		"fallback": "fmicon:note-twotone",
	});
}

export default Component;
