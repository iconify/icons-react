import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/o/o7_k_kc8x.css';
import '../../css/a/anerwraeu.css';
import '../../css/v/vf7x4zigm.css';
import '../../css/e/eq91q0b_z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="o7_k_kc8x"/><path class="anerwraeu"/></g><path class="vf7x4zigm"/><path class="eq91q0b_z"/></g>`,
		"fallback": "fmicon:weight-duotone",
	});
}

export default Component;
