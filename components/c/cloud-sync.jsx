import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g_v-u7sva.css';
import '../../css/f/fw276ebjc.css';
import '../../css/w/w7en90-wl.css';
import '../../css/k/knsj2rbxw.css';
import '../../css/h/hvb6_na4i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="g_v-u7sva"/><path class="fw276ebjc"/><path class="w7en90-wl"/><path class="knsj2rbxw"/><path class="hvb6_na4i"/></g>`,
		"fallback": "kineticons:cloud-sync",
	});
}

export default Component;
