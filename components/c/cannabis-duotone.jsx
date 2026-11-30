import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/smyij3pov.css';
import '../../css/o/onqhcnh3x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="smyij3pov"/><path class="onqhcnh3x"/><path class="smyij3pov"/></g>`,
		"fallback": "kineticons:cannabis-duotone",
	});
}

export default Component;
