import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/a7-1bnbtc.css';
import '../../css/o/oe-v6jb4s.css';
import '../../css/e/es16eus7a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="a7-1bnbtc"/><path class="oe-v6jb4s"/><path class="es16eus7a"/></g>`,
		"fallback": "kubai-line:live-photo",
	});
}

export default Component;
