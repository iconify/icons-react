import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sq0qj-baa.css';
import '../../css/i/i1c27167n.css';
import '../../css/z/z09_jkr6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="sq0qj-baa"/><path class="i1c27167n"/><path class="z09_jkr6y"/></g>`,
		"fallback": "fmicon:user-add-bulk",
	});
}

export default Component;
