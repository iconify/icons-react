import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h9lut2byu.css';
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
		"content": `<g class="dt0cm9dhy"><path class="h9lut2byu"/><path class="smyij3pov"/><path class="onqhcnh3x"/></g>`,
		"fallback": "kineticons:cannabis-filled",
	});
}

export default Component;
