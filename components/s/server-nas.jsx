import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kohwz9b1x.css';
import '../../css/r/r2iwnhbbr.css';
import '../../css/f/fbw4h6muc.css';
import '../../css/b/b7mq3wj_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="kohwz9b1x"/><path class="r2iwnhbbr"/><path class="fbw4h6muc"/><path class="b7mq3wj_f"/></g>`,
		"fallback": "kubai-line:server-nas",
	});
}

export default Component;
