import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qpi_d-a-z.css';
import '../../css/j/jy40zpbmy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qpi_d-a-z wm-k"/><path class="jy40zpbmy wm-a"/></g>`,
		"fallback": "withicons:mandarin-orange-solid",
	});
}

export default Component;
