import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n9mx36b9j.css';
import '../../css/g/g150lp0jx.css';
import '../../css/q/q-i_u5_qs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n9mx36b9j"/><path class="g150lp0jx"/><path class="n9mx36b9j"/><path class="q-i_u5_qs"/></g>`,
		"fallback": "kineticons:mask-duotone",
	});
}

export default Component;
