import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t5mrk6mkb.css';
import '../../css/b/bmvlsf21d.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/t/tjihuhbmy.css';
import '../../css/z/z1_gli2my.css';
import '../../css/r/r5n4mzb7o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGt9POVbnV" x1="0" x2="0" y1="-42.5" y2="77.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="t5mrk6mkb"/><stop offset="1" class="bmvlsf21d"/></linearGradient><linearGradient id="SVGEAAtydUy" x1="1.6" x2="21.9" y1="2.1" y2="21.9" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path fill="url(#SVGt9POVbnV)" class="tjihuhbmy wm-shadow"/><path class="wm-k z1_gli2my"/><path fill="url(#SVGEAAtydUy)" class="r5n4mzb7o wm-k"/></g>`,
		"fallback": "withicons-suite:arrow-big-left",
	});
}

export default Component;
