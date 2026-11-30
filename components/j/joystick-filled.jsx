import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jepb7kujq.css';
import '../../css/i/i_l57ubkn.css';
import '../../css/z/z61sw4bjo.css';
import '../../css/u/upb5-yb6k.css';
import '../../css/f/fo9gk428h.css';
import '../../css/p/pknklcb3b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jepb7kujq"/><path class="i_l57ubkn"/><path class="z61sw4bjo"/><path class="upb5-yb6k"/><path class="fo9gk428h"/><path class="pknklcb3b"/></g>`,
		"fallback": "kineticons:joystick-filled",
	});
}

export default Component;
