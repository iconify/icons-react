import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zriji6bec.css';
import '../../css/c/c6lgnybeu.css';
import '../../css/i/ivkm_8bmy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zriji6bec"/><path class="c6lgnybeu"/><path class="ivkm_8bmy"/></g>`,
		"fallback": "fmicon:shuffle-bulk",
	});
}

export default Component;
