import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jz-x-kbks.css';
import '../../css/g/g-kxtub0i.css';
import '../../css/n/nkze_5bra.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jz-x-kbks"/><path class="jz-x-kbks"/><path class="g-kxtub0i"/><path class="nkze_5bra"/></g>`,
		"fallback": "kineticons:piggy-bank-duotone",
	});
}

export default Component;
