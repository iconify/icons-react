import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/isfaqbb9x.css';
import '../../css/x/xf--rr5kp.css';
import '../../css/r/rs4wxtbbh.css';
import '../../css/o/o7y6pmais.css';
import '../../css/s/sydenubxu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="isfaqbb9x"/><path class="xf--rr5kp"/><path class="rs4wxtbbh"/><path class="o7y6pmais"/><path class="sydenubxu"/></g>`,
		"fallback": "fmicon:bucket-twotone",
	});
}

export default Component;
