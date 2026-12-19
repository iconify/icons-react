import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pd8wmlbhv.css';
import '../../css/l/l8ow0k_az.css';
import '../../css/l/l8igiv9ps.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pd8wmlbhv"/><path class="l8ow0k_az"/><path class="l8igiv9ps"/></g>`,
		"fallback": "fmicon:ticket-expired-twotone",
	});
}

export default Component;
