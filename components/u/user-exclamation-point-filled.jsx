import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g746rfb1o.css';
import '../../css/c/c43zmxbmn.css';
import '../../css/m/m4vec2b7h.css';
import '../../css/d/d5hoh3bdf.css';
import '../../css/s/smp07gw-w.css';
import '../../css/t/tnx0p5bub.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="g746rfb1o"/><path class="c43zmxbmn"/><path class="m4vec2b7h"/><path class="d5hoh3bdf"/><path class="smp07gw-w"/><path class="tnx0p5bub"/></g>`,
		"fallback": "kineticons:user-exclamation-point-filled",
	});
}

export default Component;
