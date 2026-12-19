import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/t/t3z-ffccr.css';
import '../../css/e/ennd66bbh.css';
import '../../css/q/qkr2ywbdi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="t3z-ffccr"/><path class="ennd66bbh"/><path class="qkr2ywbdi"/></g>`,
		"fallback": "fmicon:notification-bing-twotone",
	});
}

export default Component;
