import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mzz3evtiz.css';
import '../../css/o/ogze2h14d.css';
import '../../css/j/jftc9fpkx.css';
import '../../css/t/tqjv66bis.css';
import '../../css/z/z6lc7cbhb.css';
import '../../css/a/agx56bc7q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mzz3evtiz"/><path class="ogze2h14d"/><path class="jftc9fpkx"/><path class="tqjv66bis"/><path class="z6lc7cbhb"/><path class="agx56bc7q"/></g>`,
		"fallback": "kineticons:user-round-plus-filled",
	});
}

export default Component;
