import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tbc0yybjk.css';
import '../../css/j/j-eim95jz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tbc0yybjk"/><path class="j-eim95jz"/></g>`,
		"fallback": "kineticons:letter-w-duotone",
	});
}

export default Component;
