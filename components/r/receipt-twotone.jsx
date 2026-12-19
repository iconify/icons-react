import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/klpatrehb.css';
import '../../css/i/iwb-cqb_s.css';
import '../../css/g/g028aibbt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="klpatrehb"/><path class="iwb-cqb_s"/><path class="g028aibbt"/></g>`,
		"fallback": "fmicon:receipt-twotone",
	});
}

export default Component;
