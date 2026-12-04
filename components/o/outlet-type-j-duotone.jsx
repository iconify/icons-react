import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fnqg8swbm.css';
import '../../css/o/ove5_t2zv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fnqg8swbm secondary"/><path class="ove5_t2zv primary"/></g>`,
		"fallback": "iconaut:outlet-type-j-duotone",
	});
}

export default Component;
