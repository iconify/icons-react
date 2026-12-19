import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wr-zjvd4k.css';
import '../../css/i/i1xgoe0uz.css';
import '../../css/x/xq2e6i-ir.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wr-zjvd4k"/><path class="i1xgoe0uz"/><path class="xq2e6i-ir"/></g>`,
		"fallback": "fmicon:buildings-2-bold",
	});
}

export default Component;
