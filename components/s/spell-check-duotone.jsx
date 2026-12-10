import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xetm9dqxc.css';
import '../../css/q/qtqlo3bpd.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xetm9dqxc"/><path class="qtqlo3bpd"/></g>`,
		"fallback": "pullo:spell-check-duotone",
	});
}

export default Component;
