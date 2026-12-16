import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t5mrk6mkb.css';
import '../../css/b/bmvlsf21d.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/h/h_6ircbeu.css';
import '../../css/u/uk_2vjb0y.css';
import '../../css/p/pnghfxbzx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGXa2mVUoZ" x1="0" x2="0" y1="-46.7" y2="73.3" gradientUnits="userSpaceOnUse"><stop offset="0" class="t5mrk6mkb"/><stop offset="1" class="bmvlsf21d"/></linearGradient><linearGradient id="SVGmYg8ad8E" x1="1.1" x2="22.9" y1="2.6" y2="21.4" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path fill="url(#SVGXa2mVUoZ)" class="h_6ircbeu wm-shadow"/><path class="uk_2vjb0y wm-k"/><path fill="url(#SVGmYg8ad8E)" class="pnghfxbzx wm-k"/></g>`,
		"fallback": "withicons-suite:abacus",
	});
}

export default Component;
