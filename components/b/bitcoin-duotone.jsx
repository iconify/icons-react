import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kive6nbqg.css';
import '../../css/c/cq8v56b3l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kive6nbqg"/><path class="cq8v56b3l"/></g>`,
		"fallback": "kineticons:bitcoin-duotone",
	});
}

export default Component;
