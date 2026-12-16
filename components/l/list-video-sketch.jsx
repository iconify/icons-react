import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/x/x109u80-t.css';
import '../../css/e/el0hnud3n.css';
import '../../css/n/n39t9mu4x.css';
import '../../css/y/yb-uwvfxv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="x109u80-t"/><path class="el0hnud3n wm-k"/><path class="n39t9mu4x wm-k"/><path class="wm-a yb-uwvfxv"/></g>`,
		"fallback": "withicons:list-video-sketch",
	});
}

export default Component;
