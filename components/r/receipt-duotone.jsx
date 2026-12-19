import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/klpatrehb.css';
import '../../css/x/xlsmkfbjl.css';
import '../../css/y/ylp01-7yc.css';
import '../../css/j/jopu9wdju.css';
import '../../css/n/nj_wbjbwu.css';
import '../../css/m/mx1spiggi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="klpatrehb"/><path class="xlsmkfbjl"/><path class="ylp01-7yc"/></g><path class="jopu9wdju"/><path class="nj_wbjbwu"/><path class="mx1spiggi"/></g>`,
		"fallback": "fmicon:receipt-duotone",
	});
}

export default Component;
