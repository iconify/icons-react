import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qoccg_bfd.css';
import '../../css/k/kr3z8wi6c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qoccg_bfd"/><path class="kr3z8wi6c"/></g>`,
		"fallback": "kineticons:flag-triangle-left-duotone",
	});
}

export default Component;
