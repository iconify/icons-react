import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w40t9b6gy.css';
import '../../css/t/tvth8cdaz.css';
import '../../css/h/hctgzi56e.css';
import '../../css/a/ah22z-bzy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w40t9b6gy"/><path class="tvth8cdaz"/><path class="w40t9b6gy"/><path class="hctgzi56e"/><path class="ah22z-bzy"/></g>`,
		"fallback": "kineticons:drive-duotone",
	});
}

export default Component;
