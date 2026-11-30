import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y90hd9b3s.css';
import '../../css/g/gccu0mlra.css';
import '../../css/y/yh251lrhr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="y90hd9b3s"/><path class="gccu0mlra"/><path class="yh251lrhr"/></g>`,
		"fallback": "kineticons:round-corner-duotone",
	});
}

export default Component;
