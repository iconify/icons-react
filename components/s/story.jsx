import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mw9gxyimv.css';
import '../../css/o/ot_z0cceb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mw9gxyimv"/><path class="ot_z0cceb"/></g>`,
		"fallback": "biskit:story",
	});
}

export default Component;
