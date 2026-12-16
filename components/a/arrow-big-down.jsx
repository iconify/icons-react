import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t5mrk6mkb.css';
import '../../css/b/bmvlsf21d.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/x/x9-wgdcsa.css';
import '../../css/s/se5jhebdy.css';
import '../../css/y/y99-ql-ph.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGBPoT8c4A" x1="0" x2="0" y1="-42" y2="78" gradientUnits="userSpaceOnUse"><stop offset="0" class="t5mrk6mkb"/><stop offset="1" class="bmvlsf21d"/></linearGradient><linearGradient id="SVGipoCObUH" x1="2.1" x2="21.9" y1="2.1" y2="22.4" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path fill="url(#SVGBPoT8c4A)" class="wm-shadow x9-wgdcsa"/><path class="se5jhebdy wm-k"/><path fill="url(#SVGipoCObUH)" class="wm-k y99-ql-ph"/></g>`,
		"fallback": "withicons-suite:arrow-big-down",
	});
}

export default Component;
