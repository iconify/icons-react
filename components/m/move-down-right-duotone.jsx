import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hegr-cafx.css';
import '../../css/c/ci8u9_cng.css';
import '../../css/n/ndfajnbpk.css';
import '../../css/f/foskpiblu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hegr-cafx"/><path class="ci8u9_cng"/><path class="ndfajnbpk"/><path class="foskpiblu"/></g>`,
		"fallback": "kineticons:move-down-right-duotone",
	});
}

export default Component;
