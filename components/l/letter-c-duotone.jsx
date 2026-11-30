import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/idijlvb5a.css';
import '../../css/q/qgczj32fz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="idijlvb5a"/><path class="qgczj32fz"/></g>`,
		"fallback": "kineticons:letter-c-duotone",
	});
}

export default Component;
