import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t5mrk6mkb.css';
import '../../css/b/bmvlsf21d.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/v/vk8xqdfuy.css';
import '../../css/z/zlrjlf-jz.css';
import '../../css/i/i93xiz3fb.css';
import '../../css/w/w2er0e2mk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGXyaxbb1E" x1="0" x2="0" y1="-46.75" y2="73.25" gradientUnits="userSpaceOnUse"><stop offset="0" class="t5mrk6mkb"/><stop offset="1" class="bmvlsf21d"/></linearGradient><linearGradient id="SVGATZIjcKS" x1="4.6" x2="19.4" y1="2.1" y2="22.4" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path fill="url(#SVGXyaxbb1E)" class="vk8xqdfuy wm-shadow"/><path class="wm-k zlrjlf-jz"/><path fill="url(#SVGATZIjcKS)" class="i93xiz3fb wm-k"/><path class="w2er0e2mk wm-a"/></g>`,
		"fallback": "withicons-suite:flask-round",
	});
}

export default Component;
