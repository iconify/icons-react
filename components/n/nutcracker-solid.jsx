import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aq9n6yt4u.css';
import '../../css/t/tj6200ble.css';
import '../../css/r/re3i6eb8r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="aq9n6yt4u wm-k"/><path class="tj6200ble wm-k"/><path class="re3i6eb8r wm-k"/></g>`,
		"fallback": "withicons:nutcracker-solid",
	});
}

export default Component;
