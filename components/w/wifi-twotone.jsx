import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/njp-h8big.css';
import '../../css/u/u0xjm1b3d.css';
import '../../css/q/qzmwuqcmc.css';
import '../../css/i/ioqs53mtr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="njp-h8big"/><path class="u0xjm1b3d"/><path class="qzmwuqcmc"/><path class="ioqs53mtr"/></g>`,
		"fallback": "fmicon:wifi-twotone",
	});
}

export default Component;
