import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g3n3j3b6z.css';
import '../../css/q/qei7dx2va.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g3n3j3b6z"/><path class="qei7dx2va"/></g>`,
		"fallback": "fmicon:row-horizontal-twotone",
	});
}

export default Component;
