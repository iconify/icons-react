import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yqrp25d8s.css';
import '../../css/s/s-ginubjn.css';
import '../../css/n/nra-g8b4m.css';
import '../../css/f/f8gsx7b5s.css';
import '../../css/x/x-g2m3u4m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yqrp25d8s"/><path class="s-ginubjn"/><path class="nra-g8b4m"/><path class="f8gsx7b5s"/><path class="x-g2m3u4m"/></g>`,
		"fallback": "kineticons:air-vent-duotone",
	});
}

export default Component;
