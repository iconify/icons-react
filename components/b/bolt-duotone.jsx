import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jken4u-vt.css';
import '../../css/c/c-is5pb0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jken4u-vt"/><path class="jken4u-vt"/><path class="c-is5pb0b"/></g>`,
		"fallback": "kineticons:bolt-duotone",
	});
}

export default Component;
