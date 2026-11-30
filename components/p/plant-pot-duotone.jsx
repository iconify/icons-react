import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/m/mfmmipbqs.css';
import '../../css/f/fofmzi9ye.css';
import '../../css/p/p0hi_9aen.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="mfmmipbqs"/><path class="fofmzi9ye"/><path class="p0hi_9aen"/></g>`,
		"fallback": "kineticons:plant-pot-duotone",
	});
}

export default Component;
