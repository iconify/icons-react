import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u_6hf6b9p.css';
import '../../css/x/xkrl5i4om.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u_6hf6b9p"/><path class="xkrl5i4om"/></g>`,
		"fallback": "fmicon:filter-search-bold",
	});
}

export default Component;
