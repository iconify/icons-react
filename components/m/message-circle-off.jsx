import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t5mrk6mkb.css';
import '../../css/b/bmvlsf21d.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/v/v6fhe4bde.css';
import '../../css/g/gazvf3bhp.css';
import '../../css/c/cpite-39t.css';
import '../../css/a/a598jjbqx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG33Dehbqk" x1="0" x2="0" y1="-46.45" y2="73.55" gradientUnits="userSpaceOnUse"><stop offset="0" class="t5mrk6mkb"/><stop offset="1" class="bmvlsf21d"/></linearGradient><linearGradient id="SVGLQk3qc0u" x1="1.6" x2="22.4" y1="1.5" y2="22.4" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path fill="url(#SVG33Dehbqk)" class="v6fhe4bde wm-shadow"/><path class="gazvf3bhp wm-k"/><path fill="url(#SVGLQk3qc0u)" class="cpite-39t wm-k"/><path class="a598jjbqx wm-s"/></g>`,
		"fallback": "withicons-suite:message-circle-off",
	});
}

export default Component;
