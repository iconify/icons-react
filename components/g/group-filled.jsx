import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dsmtzib0v.css';
import '../../css/o/ogze2h14d.css';
import '../../css/j/jftc9fpkx.css';
import '../../css/w/wlk7cymyb.css';
import '../../css/y/yh3pvrblm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dsmtzib0v"/><path class="ogze2h14d"/><path class="jftc9fpkx"/><path class="wlk7cymyb"/><path class="yh3pvrblm"/></g>`,
		"fallback": "kineticons:group-filled",
	});
}

export default Component;
