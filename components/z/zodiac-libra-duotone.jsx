import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kebknrbul.css';
import '../../css/b/b0jk_7blu.css';
import '../../css/p/pokmadbzq.css';
import '../../css/j/jkuojibnm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kebknrbul"/><path class="b0jk_7blu"/><path class="pokmadbzq"/><path class="jkuojibnm"/></g>`,
		"fallback": "kineticons:zodiac-libra-duotone",
	});
}

export default Component;
