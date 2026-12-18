import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bzbwuccwf.css';
import '../../css/i/iw_neeynl.css';
import '../../css/e/e0lckfbjv.css';
import '../../css/m/mjtr7-b1i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="bzbwuccwf"/><path class="iw_neeynl"/><path class="e0lckfbjv"/><path class="mjtr7-b1i"/></g>`,
		"fallback": "kubai-line:logs",
	});
}

export default Component;
