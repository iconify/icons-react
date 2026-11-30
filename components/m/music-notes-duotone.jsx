import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/v/vu7zgc8gt.css';
import '../../css/p/pcklzm9pk.css';
import '../../css/y/yppf1sb7c.css';
import '../../css/r/rmha662jo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="vu7zgc8gt"/><path class="pcklzm9pk"/><path class="yppf1sb7c"/><path class="rmha662jo"/></g>`,
		"fallback": "kineticons:music-notes-duotone",
	});
}

export default Component;
