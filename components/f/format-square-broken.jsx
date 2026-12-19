import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gaeevn-cz.css';
import '../../css/i/ikkg-cb0v.css';
import '../../css/y/y27_dibbv.css';
import '../../css/j/j7mfs5mav.css';
import '../../css/e/eo-__s4vg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gaeevn-cz"/><path class="ikkg-cb0v"/><path class="y27_dibbv"/><path class="j7mfs5mav"/><path class="eo-__s4vg"/></g>`,
		"fallback": "fmicon:format-square-broken",
	});
}

export default Component;
