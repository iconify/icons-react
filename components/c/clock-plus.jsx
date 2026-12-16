import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t5mrk6mkb.css';
import '../../css/b/bmvlsf21d.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/g/g68qljctg.css';
import '../../css/c/cxxb9iaga.css';
import '../../css/i/ii_si8bzk.css';
import '../../css/p/p8p965b0a.css';
import '../../css/x/xjppeg71r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGYgk0xbCp" x1="0" x2="0" y1="-42.3" y2="77.7" gradientUnits="userSpaceOnUse"><stop offset="0" class="t5mrk6mkb"/><stop offset="1" class="bmvlsf21d"/></linearGradient><linearGradient id="SVGo4A8ecdI" x1="1.6" x2="22.4" y1="1.6" y2="22.4" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path fill="url(#SVGYgk0xbCp)" class="g68qljctg wm-shadow"/><path class="cxxb9iaga wm-k"/><path fill="url(#SVGo4A8ecdI)" class="ii_si8bzk wm-k"/><path class="p8p965b0a wm-a"/><path class="wm-s xjppeg71r"/></g>`,
		"fallback": "withicons-suite:clock-plus",
	});
}

export default Component;
