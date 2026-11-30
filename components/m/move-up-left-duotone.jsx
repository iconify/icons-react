import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f7uq3re1y.css';
import '../../css/c/ci8u9_cng.css';
import '../../css/f/fc7thebmg.css';
import '../../css/f/foskpiblu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f7uq3re1y"/><path class="ci8u9_cng"/><path class="fc7thebmg"/><path class="foskpiblu"/></g>`,
		"fallback": "kineticons:move-up-left-duotone",
	});
}

export default Component;
