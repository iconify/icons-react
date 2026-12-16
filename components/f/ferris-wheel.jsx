import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t5mrk6mkb.css';
import '../../css/b/bmvlsf21d.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/w/wi3jwzt6y.css';
import '../../css/p/p-eivlbmr.css';
import '../../css/b/bvkxlfb1q.css';
import '../../css/z/zs17owbfa.css';
import '../../css/o/ok4r5ubvl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGYrAwVdur" x1="0" x2="0" y1="-43.1" y2="76.9" gradientUnits="userSpaceOnUse"><stop offset="0" class="t5mrk6mkb"/><stop offset="1" class="bmvlsf21d"/></linearGradient><linearGradient id="SVGUr7vkc7P" x1="3.6" x2="20.4" y1="1.1" y2="22.4" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path fill="url(#SVGYrAwVdur)" class="wi3jwzt6y wm-shadow"/><path class="p-eivlbmr wm-k"/><path fill="url(#SVGUr7vkc7P)" class="bvkxlfb1q wm-k"/><path class="wm-k zs17owbfa"/><path class="ok4r5ubvl wm-a"/></g>`,
		"fallback": "withicons-suite:ferris-wheel",
	});
}

export default Component;
