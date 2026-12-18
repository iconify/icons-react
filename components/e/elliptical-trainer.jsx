import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ce3hqgewq.css';
import '../../css/o/obqf9mbim.css';
import '../../css/p/ppl22lbut.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ce3hqgewq"/><path class="obqf9mbim"/><path class="ppl22lbut"/></g>`,
		"fallback": "nodo:elliptical-trainer",
	});
}

export default Component;
