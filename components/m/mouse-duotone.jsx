import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mpcy1j63p.css';
import '../../css/f/fbmbopspu.css';
import '../../css/i/imgba4d4s.css';
import '../../css/q/q79u_lbov.css';
import '../../css/s/sm7qlsbcr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mpcy1j63p"/><path class="fbmbopspu"/></g><path class="imgba4d4s"/><path class="q79u_lbov"/><path class="sm7qlsbcr"/></g>`,
		"fallback": "fmicon:mouse-duotone",
	});
}

export default Component;
