import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/syyncb8db.css';
import '../../css/a/aii0l8m5l.css';
import '../../css/r/r2rj7jbra.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="syyncb8db"/><path class="aii0l8m5l"/><path class="r2rj7jbra"/></g>`,
		"fallback": "kubai-duotone:soap",
	});
}

export default Component;
