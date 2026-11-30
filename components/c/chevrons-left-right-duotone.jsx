import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uo6auxt7p.css';
import '../../css/h/heq4a24pv.css';
import '../../css/v/vf2ew6hnf.css';
import '../../css/o/os_024-qa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="uo6auxt7p"/><path class="heq4a24pv"/><path class="vf2ew6hnf"/><path class="os_024-qa"/></g>`,
		"fallback": "kineticons:chevrons-left-right-duotone",
	});
}

export default Component;
