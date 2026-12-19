import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lx2lhmxot.css';
import '../../css/i/i_zi3tbmv.css';
import '../../css/z/z111jibvm.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lx2lhmxot"/><path class="i_zi3tbmv"/><path class="z111jibvm"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:chart-business-outline",
	});
}

export default Component;
