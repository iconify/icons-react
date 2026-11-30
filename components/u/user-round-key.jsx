import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j83a9lb2s.css';
import '../../css/l/lpjnsbbun.css';
import '../../css/u/uqsj29fxj.css';
import '../../css/j/jftc9fpkx.css';
import '../../css/d/d5t4g0b0x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j83a9lb2s"/><path class="lpjnsbbun"/><path class="uqsj29fxj"/><path class="jftc9fpkx"/><path class="d5t4g0b0x"/></g>`,
		"fallback": "kineticons:user-round-key",
	});
}

export default Component;
