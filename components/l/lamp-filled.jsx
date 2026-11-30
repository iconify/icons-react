import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fpk113b5v.css';
import '../../css/k/kr9l7gbgs.css';
import '../../css/i/id2d987-o.css';
import '../../css/e/e-sz0-b2b.css';
import '../../css/o/ohhz_s35v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fpk113b5v"/><path class="kr9l7gbgs"/><path class="id2d987-o"/><path class="e-sz0-b2b"/><path class="ohhz_s35v"/></g>`,
		"fallback": "kineticons:lamp-filled",
	});
}

export default Component;
