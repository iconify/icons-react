import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d1y75dwxr.css';
import '../../css/w/w6dnm53_w.css';
import '../../css/h/hw_cz1bmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d1y75dwxr"/><path class="w6dnm53_w"/><path class="hw_cz1bmb"/></g>`,
		"fallback": "kineticons:lamp-wall-up",
	});
}

export default Component;
