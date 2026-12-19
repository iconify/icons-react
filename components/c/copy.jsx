import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fhh3i9tjq.css';
import '../../css/d/d5c_b4bmi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fhh3i9tjq"/><path class="d5c_b4bmi"/></g>`,
		"fallback": "fmicon:copy",
	});
}

export default Component;
