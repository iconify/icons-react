import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bfgn0bbju.css';
import '../../css/g/g70_zg1-p.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bfgn0bbju"/><path class="g70_zg1-p"/></g>`,
		"fallback": "pullo:clock-check-duotone",
	});
}

export default Component;
