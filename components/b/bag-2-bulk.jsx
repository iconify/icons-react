import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c4p-t_b3m.css';
import '../../css/m/m3v24cx1c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c4p-t_b3m"/><path class="m3v24cx1c"/></g>`,
		"fallback": "fmicon:bag-2-bulk",
	});
}

export default Component;
