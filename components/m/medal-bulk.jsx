import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pjpjzh7ud.css';
import '../../css/i/i3d673_ku.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pjpjzh7ud"/><path class="i3d673_ku"/></g>`,
		"fallback": "fmicon:medal-bulk",
	});
}

export default Component;
