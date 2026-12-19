import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yq1ce8b4e.css';
import '../../css/l/lmv3d36zl.css';
import '../../css/r/rc68mxb0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yq1ce8b4e"/><path class="lmv3d36zl"/><path class="rc68mxb0m"/></g>`,
		"fallback": "fmicon:user-cirlce-add-bold",
	});
}

export default Component;
