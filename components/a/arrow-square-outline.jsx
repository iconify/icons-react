import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sdglqwbbn.css';
import '../../css/s/sb2uc3jyt.css';
import '../../css/t/t01gydbmq.css';
import '../../css/o/oi5ltubmr.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="sdglqwbbn"/><path class="sb2uc3jyt"/><path class="t01gydbmq"/><path class="oi5ltubmr"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:arrow-square-outline",
	});
}

export default Component;
