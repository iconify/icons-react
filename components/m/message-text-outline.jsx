import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yrlzotbcr.css';
import '../../css/a/ath5u6ydn.css';
import '../../css/a/ame31xb3f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yrlzotbcr"/><path class="ath5u6ydn"/><path class="ame31xb3f"/></g>`,
		"fallback": "fmicon:message-text-outline",
	});
}

export default Component;
