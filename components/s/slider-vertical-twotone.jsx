import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gugq_vbkd.css';
import '../../css/p/pqzhombfs.css';
import '../../css/q/q5vamgbmr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gugq_vbkd"/><path class="pqzhombfs"/><path class="q5vamgbmr"/></g>`,
		"fallback": "fmicon:slider-vertical-twotone",
	});
}

export default Component;
