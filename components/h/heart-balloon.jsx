import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/d/dwfpz0bss.css';
import '../../css/u/uuf1e8bop.css';
import '../../css/q/qhxnsrv0i.css';
import '../../css/t/tjm9wzbwv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="dwfpz0bss wm-shadow"/><path class="uuf1e8bop wm-shadow"/><path class="qhxnsrv0i"/><path class="tjm9wzbwv"/></g>`,
		"fallback": "withicons-brutal:heart-balloon",
	});
}

export default Component;
