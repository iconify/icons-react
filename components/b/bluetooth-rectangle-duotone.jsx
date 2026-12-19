import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/sx1i-hblh.css';
import '../../css/y/yu6e47bgq.css';
import '../../css/l/l5mwb2bji.css';
import '../../css/l/lxim3op6b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="sx1i-hblh"/><path class="yu6e47bgq"/></g><path class="l5mwb2bji"/><path class="lxim3op6b"/></g>`,
		"fallback": "fmicon:bluetooth-rectangle-duotone",
	});
}

export default Component;
