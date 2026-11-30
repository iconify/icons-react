import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b3e9dlmbx.css';
import '../../css/m/mf08f0ioe.css';
import '../../css/m/m90fbdcul.css';
import '../../css/n/nw8sqkbnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="b3e9dlmbx"/><path class="mf08f0ioe"/><path class="m90fbdcul"/><path class="nw8sqkbnd"/></g>`,
		"fallback": "kineticons:zodiac-aries-duotone",
	});
}

export default Component;
