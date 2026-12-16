import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wgg6w-bgo.css';
import '../../css/n/nqhd1pbhl.css';
import '../../css/p/p-e8mzb4o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wgg6w-bgo wm-k"/><path class="nqhd1pbhl wm-a"/><path class="p-e8mzb4o wm-s"/></g>`,
		"fallback": "withicons:door-lock-solid",
	});
}

export default Component;
