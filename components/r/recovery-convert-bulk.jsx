import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l86mwbcyl.css';
import '../../css/v/vgdfj-0zd.css';
import '../../css/t/tk8u5kbfk.css';
import '../../css/s/sp4zmtpth.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="l86mwbcyl"/><path class="vgdfj-0zd"/><path class="tk8u5kbfk"/><path class="sp4zmtpth"/></g>`,
		"fallback": "fmicon:recovery-convert-bulk",
	});
}

export default Component;
