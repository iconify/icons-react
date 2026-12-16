import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u_0pf8w0v.css';
import '../../css/x/xtg1bc7ih.css';
import '../../css/w/wufsiwb5k.css';
import '../../css/z/zdp25ti8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="u_0pf8w0v"/><path class="wm-a xtg1bc7ih"/><path class="wufsiwb5k"/><path class="wm-a zdp25ti8x"/></g>`,
		"fallback": "withicons:hand-metal-duo",
	});
}

export default Component;
