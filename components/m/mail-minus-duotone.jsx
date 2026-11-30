import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wvbbq7zbp.css';
import '../../css/r/r9-8m60qe.css';
import '../../css/r/rhstsgbkl.css';
import '../../css/t/td9izue3p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wvbbq7zbp"/><path class="r9-8m60qe"/><path class="rhstsgbkl"/><path class="td9izue3p"/></g>`,
		"fallback": "kineticons:mail-minus-duotone",
	});
}

export default Component;
