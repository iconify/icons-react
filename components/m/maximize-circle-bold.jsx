import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x4p9z4pfm.css';
import '../../css/z/zsbkriltv.css';
import '../../css/k/k0r2azckq.css';
import '../../css/z/zzj8onl-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x4p9z4pfm"/><path class="zsbkriltv"/><path class="k0r2azckq"/><path class="zzj8onl-d"/></g>`,
		"fallback": "fmicon:maximize-circle-bold",
	});
}

export default Component;
