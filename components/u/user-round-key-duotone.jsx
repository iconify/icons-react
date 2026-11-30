import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mi2bg4brt.css';
import '../../css/j/jftc9fpkx.css';
import '../../css/d/d5t4g0b0x.css';
import '../../css/j/j83a9lb2s.css';
import '../../css/l/lpjnsbbun.css';
import '../../css/u/uqsj29fxj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mi2bg4brt"/><path class="jftc9fpkx"/><path class="d5t4g0b0x"/><path class="j83a9lb2s"/><path class="lpjnsbbun"/><path class="uqsj29fxj"/><path class="jftc9fpkx"/><path class="d5t4g0b0x"/></g>`,
		"fallback": "kineticons:user-round-key-duotone",
	});
}

export default Component;
