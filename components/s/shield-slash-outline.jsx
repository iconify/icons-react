import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yrr32bbux.css';
import '../../css/a/a03byw24p.css';
import '../../css/c/cir84wb_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yrr32bbux"/><path class="a03byw24p"/><path class="cir84wb_f"/></g>`,
		"fallback": "fmicon:shield-slash-outline",
	});
}

export default Component;
