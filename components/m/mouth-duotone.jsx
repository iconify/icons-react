import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/epu9o7b7j.css';
import '../../css/q/qk25g754a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="epu9o7b7j"/><path class="qk25g754a"/><path class="epu9o7b7j"/></g>`,
		"fallback": "kineticons:mouth-duotone",
	});
}

export default Component;
