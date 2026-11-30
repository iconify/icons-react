import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qitn5eb6i.css';
import '../../css/c/ckns1idjw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qitn5eb6i secondary"/><path class="ckns1idjw primary"/></g>`,
		"fallback": "iconaut:inbox-check-duotone",
	});
}

export default Component;
