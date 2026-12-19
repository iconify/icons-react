import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pxtnn88jn.css';
import '../../css/l/lef0z6b4f.css';
import '../../css/h/h-qlj_ppi.css';
import '../../css/m/mzymbbb8w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pxtnn88jn"/><path class="lef0z6b4f"/><path class="h-qlj_ppi"/><path class="mzymbbb8w"/></g>`,
		"fallback": "fmicon:element-4-outline",
	});
}

export default Component;
