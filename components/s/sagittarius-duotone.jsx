import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/p/p581xac3a.css';
import '../../css/f/f30ojnbdp.css';
import '../../css/z/znktbeata.css';
import '../../css/e/e6j5adcto.css';
import '../../css/j/jgyi9cbbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="p581xac3a"/><path class="f30ojnbdp"/></g><path class="znktbeata"/><path class="e6j5adcto"/><path class="jgyi9cbbh"/></g>`,
		"fallback": "fmicon:sagittarius-duotone",
	});
}

export default Component;
