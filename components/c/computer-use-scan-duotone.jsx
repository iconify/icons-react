import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qs05g0bwf.css';
import '../../css/u/unrr_5h4r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qs05g0bwf secondary"/><path class="primary unrr_5h4r"/></g>`,
		"fallback": "iconaut:computer-use-scan-duotone",
	});
}

export default Component;
