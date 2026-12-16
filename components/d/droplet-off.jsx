import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t5mrk6mkb.css';
import '../../css/b/bmvlsf21d.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/b/bk5d8tp0i.css';
import '../../css/k/kf3e3nboi.css';
import '../../css/g/glhhshsst.css';
import '../../css/a/a598jjbqx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGhsqFucBs" x1="0" x2="0" y1="-45.6" y2="74.4" gradientUnits="userSpaceOnUse"><stop offset="0" class="t5mrk6mkb"/><stop offset="1" class="bmvlsf21d"/></linearGradient><linearGradient id="SVGh2ETRcfw" x1="4.1" x2="19.9" y1="1.6" y2="22.4" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path fill="url(#SVGhsqFucBs)" class="bk5d8tp0i wm-shadow"/><path class="kf3e3nboi wm-k"/><path fill="url(#SVGh2ETRcfw)" class="glhhshsst wm-k"/><path class="a598jjbqx wm-s"/></g>`,
		"fallback": "withicons-suite:droplet-off",
	});
}

export default Component;
