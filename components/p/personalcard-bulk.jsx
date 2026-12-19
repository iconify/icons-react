import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h2kiq-bhp.css';
import '../../css/c/c4-06jbcj.css';
import '../../css/r/r96k98b7d.css';
import '../../css/h/hr5p3dbau.css';
import '../../css/a/a_v3o0wlb.css';
import '../../css/c/ccfadfbkl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h2kiq-bhp"/><path class="c4-06jbcj"/><path class="r96k98b7d"/><path class="hr5p3dbau"/><path class="a_v3o0wlb"/><path class="ccfadfbkl"/></g>`,
		"fallback": "fmicon:personalcard-bulk",
	});
}

export default Component;
