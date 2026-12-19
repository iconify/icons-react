import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ed5ekj_vm.css';
import '../../css/v/vfd1-slxa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ed5ekj_vm"/><path class="vfd1-slxa"/></g>`,
		"fallback": "fmicon:lamp-on-bulk",
	});
}

export default Component;
