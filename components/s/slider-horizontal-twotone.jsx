import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yl4lbgjwr.css';
import '../../css/h/hyuj1bbex.css';
import '../../css/s/se5v57wwf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yl4lbgjwr"/><path class="hyuj1bbex"/><path class="se5v57wwf"/></g>`,
		"fallback": "fmicon:slider-horizontal-twotone",
	});
}

export default Component;
