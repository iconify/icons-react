import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/o/ojmr8yttl.css';
import '../../css/t/tk83ovu0r.css';
import '../../css/g/gwn40t8cr.css';
import '../../css/j/j22o3zbkb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGi9Kkscuj" x1="14.1" x2="22.9" y1="4.1" y2="20.9" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient><linearGradient id="SVGIRixzerW" x1="1.4" x2="13.6" y1="3.9" y2="21.1" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path class="ojmr8yttl wm-a"/><path fill="url(#SVGi9Kkscuj)" class="tk83ovu0r wm-a"/><path class="gwn40t8cr wm-k"/><path fill="url(#SVGIRixzerW)" class="j22o3zbkb wm-k"/></g>`,
		"fallback": "withicons-suite:a-arrow-down",
	});
}

export default Component;
