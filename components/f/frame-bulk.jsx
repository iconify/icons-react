import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tth3z9bhk.css';
import '../../css/y/ysjgtmb0k.css';
import '../../css/j/jvt9_wbgv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tth3z9bhk"/><path class="ysjgtmb0k"/><path class="jvt9_wbgv"/></g>`,
		"fallback": "fmicon:frame-bulk",
	});
}

export default Component;
