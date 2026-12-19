import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ue1a3c00t.css';
import '../../css/b/bm4qiub5a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ue1a3c00t"/><path class="bm4qiub5a"/></g>`,
		"fallback": "fmicon:grid-4-bold",
	});
}

export default Component;
