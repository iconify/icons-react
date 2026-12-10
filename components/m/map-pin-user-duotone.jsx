import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/oes8dkbys.css';
import '../../css/f/fs3tclivj.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="oes8dkbys"/><path class="fs3tclivj"/></g>`,
		"fallback": "pullo:map-pin-user-duotone",
	});
}

export default Component;
