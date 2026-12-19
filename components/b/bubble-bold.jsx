import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tm5699bmv.css';
import '../../css/k/k2jxzsrcr.css';
import '../../css/v/vn6wpofbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tm5699bmv"/><path class="k2jxzsrcr"/><path class="vn6wpofbh"/></g>`,
		"fallback": "fmicon:bubble-bold",
	});
}

export default Component;
