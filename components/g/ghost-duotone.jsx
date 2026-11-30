import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n7y6ulbsm.css';
import '../../css/s/s_0ow1bgw.css';
import '../../css/e/esyjtm_0d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n7y6ulbsm"/><path class="s_0ow1bgw"/><path class="n7y6ulbsm"/><path class="esyjtm_0d"/></g>`,
		"fallback": "kineticons:ghost-duotone",
	});
}

export default Component;
