import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mth-a2b4p.css';
import '../../css/u/uul5lobil.css';
import '../../css/z/zispgrbmf.css';
import '../../css/p/pcq9g-bhb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mth-a2b4p"/><path class="uul5lobil"/><path class="zispgrbmf"/><path class="pcq9g-bhb"/></g>`,
		"fallback": "fmicon:chart-4-bulk",
	});
}

export default Component;
