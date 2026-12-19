import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dyex14bqk.css';
import '../../css/i/ikkg-cb0v.css';
import '../../css/h/h0knjub0e.css';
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
		"content": `<g class="hntgybcog"><path class="dyex14bqk"/><path class="ikkg-cb0v"/><path class="h0knjub0e"/><path class="j7mfs5mav"/><path class="eo-__s4vg"/></g>`,
		"fallback": "fmicon:format-square-twotone",
	});
}

export default Component;
