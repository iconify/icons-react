import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ens2njbhi.css';
import '../../css/u/u00_nf3_h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ens2njbhi"/><path class="ens2njbhi"/><path class="u00_nf3_h"/></g>`,
		"fallback": "kineticons:message-square-check-duotone",
	});
}

export default Component;
