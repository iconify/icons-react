import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uguz1gbdx.css';
import '../../css/x/x8ic5g4_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="uguz1gbdx"/><path class="x8ic5g4_n"/></g>`,
		"fallback": "kineticons:letter-v-duotone",
	});
}

export default Component;
