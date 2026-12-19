import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m023dnbyw.css';
import '../../css/k/kof2cac4b.css';
import '../../css/u/uqcne-bnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m023dnbyw"/><path class="kof2cac4b"/><path class="uqcne-bnt"/></g>`,
		"fallback": "fmicon:3dcube-outline",
	});
}

export default Component;
