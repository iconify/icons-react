import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/f2u3k47an.css';
import '../../css/i/ihusxxbip.css';
import '../../css/h/h0znj2bjl.css';
import '../../css/d/dzuz__boi.css';
import '../../css/r/rbbm7ubpw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="f2u3k47an"/><path class="ihusxxbip"/></g><path class="h0znj2bjl"/><path class="dzuz__boi"/><path class="rbbm7ubpw"/></g>`,
		"fallback": "fmicon:filter-tick-duotone",
	});
}

export default Component;
