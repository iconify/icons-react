import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t5mrk6mkb.css';
import '../../css/b/bmvlsf21d.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/r/rc3gcwm_b.css';
import '../../css/k/kegd2kb4x.css';
import '../../css/y/ymx-clblw.css';
import '../../css/s/s1xx8fbrw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGq4mv9dCg" x1="0" x2="0" y1="-40.15" y2="79.85" gradientUnits="userSpaceOnUse"><stop offset="0" class="t5mrk6mkb"/><stop offset="1" class="bmvlsf21d"/></linearGradient><linearGradient id="SVGuKXFwdsq" x1="1.6" x2="22.4" y1="4.6" y2="20.4" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path fill="url(#SVGq4mv9dCg)" class="rc3gcwm_b wm-shadow"/><path class="kegd2kb4x wm-k"/><path fill="url(#SVGuKXFwdsq)" class="wm-k ymx-clblw"/><path class="s1xx8fbrw wm-a"/></g>`,
		"fallback": "withicons-suite:shoe",
	});
}

export default Component;
