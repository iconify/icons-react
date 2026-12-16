import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/l4o41bh2w.css';
import '../../css/o/ob3pdtv2g.css';
import '../../css/t/tlw2rbqfk.css';
import '../../css/j/jnkukhw6v.css';
import '../../css/y/ytvvbkbye.css';
import '../../css/b/b14bgo3ru.css';
import '../../css/w/wpsh7cdfy.css';
import '../../css/f/f09h21dic.css';
import '../../css/r/r3etnocco.css';
import '../../css/l/lyoun2bsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="l4o41bh2w wm-shadow"/><path class="ob3pdtv2g wm-shadow"/><path class="tlw2rbqfk"/><path class="jnkukhw6v"/><path class="ytvvbkbye"/><path class="b14bgo3ru"/><path class="wm-shine wpsh7cdfy"/><path class="f09h21dic wm-shine"/><path class="r3etnocco"/><path class="lyoun2bsc"/></g>`,
		"fallback": "withicons-skeuo:message-square-heart",
	});
}

export default Component;
