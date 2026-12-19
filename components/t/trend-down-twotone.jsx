import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/u/uvmyy1vol.css';
import '../../css/t/tjgedthxf.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="uvmyy1vol"/><path class="tjgedthxf"/></g><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:trend-down-twotone",
	});
}

export default Component;
