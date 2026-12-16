import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/hx_kwqfyt.css';
import '../../css/s/sblmnpbmb.css';
import '../../css/o/ox1k83zjf.css';
import '../../css/e/e0u8ukhal.css';
import '../../css/w/w1g_w1bro.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="hx_kwqfyt wm-k"/><path class="sblmnpbmb wm-a"/><path class="ox1k83zjf wm-shadow"/><path class="e0u8ukhal wm-k"/><path class="w1g_w1bro wm-a"/></g>`,
		"fallback": "withicons:calendar-cog-engrave",
	});
}

export default Component;
