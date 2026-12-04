import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x_qs5n_ej.css';
import '../../css/r/r7anqrbof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary x_qs5n_ej"/><path class="primary r7anqrbof"/></g>`,
		"fallback": "iconaut:outlet-type-g-duotone",
	});
}

export default Component;
