import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vmu4npywa.css';
import '../../css/t/t5cm36bpd.css';
import '../../css/l/lykv9eo9e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vmu4npywa"/><path class="t5cm36bpd"/><path class="lykv9eo9e"/></g>`,
		"fallback": "fmicon:edit-bulk",
	});
}

export default Component;
