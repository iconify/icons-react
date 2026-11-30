import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m-94gpuqv.css';
import '../../css/e/e14kgybxc.css';
import '../../css/y/y_gubef4h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m-94gpuqv"/><path class="e14kgybxc"/><path class="y_gubef4h"/></g>`,
		"fallback": "kineticons:ear-duotone",
	});
}

export default Component;
