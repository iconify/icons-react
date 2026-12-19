import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jv2fahbfp.css';
import '../../css/d/dpgjqcbcr.css';
import '../../css/t/twtcwdbwm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jv2fahbfp"/><path class="dpgjqcbcr"/><path class="twtcwdbwm"/></g>`,
		"fallback": "fmicon:copy-success-twotone",
	});
}

export default Component;
