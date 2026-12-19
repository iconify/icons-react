import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y3r06gtin.css';
import '../../css/p/pxtnn88jn.css';
import '../../css/l/lef0z6b4f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y3r06gtin"/><path class="pxtnn88jn"/><path class="lef0z6b4f"/></g>`,
		"fallback": "fmicon:element-1-outline",
	});
}

export default Component;
