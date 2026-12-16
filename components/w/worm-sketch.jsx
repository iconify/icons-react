import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/ohm_4s54t.css';
import '../../css/s/shw8wm0mq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ohm_4s54t"/><path class="shw8wm0mq"/></g>`,
		"fallback": "withicons:worm-sketch",
	});
}

export default Component;
