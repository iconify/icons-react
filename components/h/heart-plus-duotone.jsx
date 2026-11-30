import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wq5scxqqy.css';
import '../../css/t/thj7_3vop.css';
import '../../css/t/t1h_jqbgm.css';
import '../../css/v/vdq8lyksd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wq5scxqqy"/><path class="thj7_3vop"/><path class="t1h_jqbgm"/><path class="vdq8lyksd"/></g>`,
		"fallback": "kineticons:heart-plus-duotone",
	});
}

export default Component;
