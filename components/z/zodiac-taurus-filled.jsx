import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/amtqnabsa.css';
import '../../css/z/z87mytbwr.css';
import '../../css/i/iubxhh0ze.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="amtqnabsa"/><path class="z87mytbwr"/><path class="iubxhh0ze"/></g>`,
		"fallback": "kineticons:zodiac-taurus-filled",
	});
}

export default Component;
