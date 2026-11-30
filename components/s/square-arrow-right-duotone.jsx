import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/l/l0v-b4kbr.css';
import '../../css/l/l0wx78f5p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="l0v-b4kbr"/><path class="l0wx78f5p"/></g>`,
		"fallback": "kineticons:square-arrow-right-duotone",
	});
}

export default Component;
