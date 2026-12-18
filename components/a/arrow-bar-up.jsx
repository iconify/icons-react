import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o2-j60ptv.css';
import '../../css/s/srlxvmbyg.css';
import '../../css/t/tnrvpm1up.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o2-j60ptv"/><path class="srlxvmbyg"/><path class="tnrvpm1up"/></g>`,
		"fallback": "biskit:arrow-bar-up",
	});
}

export default Component;
