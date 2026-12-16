import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t5mrk6mkb.css';
import '../../css/b/bmvlsf21d.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/o/oc-h01b2p.css';
import '../../css/i/i2nwfyqpi.css';
import '../../css/t/t_l0yqbbb.css';
import '../../css/f/fkhma-bzs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGMni0HcNF" x1="0" x2="0" y1="-40.5" y2="79.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="t5mrk6mkb"/><stop offset="1" class="bmvlsf21d"/></linearGradient><linearGradient id="SVGa2yQudbN" x1="1.6" x2="22.4" y1="2.6" y2="20.9" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path fill="url(#SVGMni0HcNF)" class="oc-h01b2p wm-shadow"/><path class="i2nwfyqpi wm-k"/><path class="t_l0yqbbb wm-k"/><path fill="url(#SVGa2yQudbN)" class="fkhma-bzs wm-k"/></g>`,
		"fallback": "withicons-suite:bed-double",
	});
}

export default Component;
