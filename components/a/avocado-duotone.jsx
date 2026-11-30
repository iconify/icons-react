import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bml0adb0x.css';
import '../../css/t/teiejsutz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bml0adb0x"/><path class="bml0adb0x"/><path class="teiejsutz"/></g>`,
		"fallback": "kineticons:avocado-duotone",
	});
}

export default Component;
