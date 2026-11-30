import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/w/wpwiclncb.css';
import '../../css/g/gvmte8b4i.css';
import '../../css/h/h33eu2b8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="wpwiclncb"/><path class="gvmte8b4i"/><path class="h33eu2b8x"/></g>`,
		"fallback": "kineticons:lamp-wall-down-duotone",
	});
}

export default Component;
