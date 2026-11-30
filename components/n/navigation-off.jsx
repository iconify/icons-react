import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/erj_pw0mc.css';
import '../../css/h/htldm117r.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="erj_pw0mc"/><path class="htldm117r"/><path class="h5aasnoaq"/></g>`,
		"fallback": "kineticons:navigation-off",
	});
}

export default Component;
