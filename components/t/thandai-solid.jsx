import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qs77dg5ah.css';
import '../../css/c/cwvmrdxyq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qs77dg5ah wm-k"/><path class="cwvmrdxyq wm-a"/></g>`,
		"fallback": "withicons:thandai-solid",
	});
}

export default Component;
