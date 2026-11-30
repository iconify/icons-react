import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mfr_vgb3m.css';
import '../../css/t/tlifknbtr.css';
import '../../css/i/iyc6x2bws.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mfr_vgb3m"/><path class="tlifknbtr"/><path class="iyc6x2bws"/></g>`,
		"fallback": "kineticons:rotate-ccw-square",
	});
}

export default Component;
