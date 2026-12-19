import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ul4ndyp4f.css';
import '../../css/a/az3ndf-4t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ul4ndyp4f"/><path class="az3ndf-4t"/></g>`,
		"fallback": "fmicon:wanchain-wan-2-bold",
	});
}

export default Component;
