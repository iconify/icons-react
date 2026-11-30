import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eit69n8yi.css';
import '../../css/d/dwzns-u7t.css';
import '../../css/y/ylgp65mpw.css';
import '../../css/s/sk_1bsbgp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="eit69n8yi"/><path class="dwzns-u7t"/><path class="ylgp65mpw"/><path class="sk_1bsbgp"/></g>`,
		"fallback": "kineticons:strength-duotone",
	});
}

export default Component;
