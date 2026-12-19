import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z1trlfhuz.css';
import '../../css/k/kp4utdbou.css';
import '../../css/i/i35o2sdfu.css';
import '../../css/g/gl3742smm.css';
import '../../css/l/ljtrztbdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z1trlfhuz"/><path class="kp4utdbou"/><path class="i35o2sdfu"/><path class="gl3742smm"/><path class="ljtrztbdy"/></g>`,
		"fallback": "fmicon:message-remove-outline",
	});
}

export default Component;
