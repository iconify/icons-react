import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wugtiwm7n.css';
import '../../css/q/qrko3bcjm.css';
import '../../css/w/w301r8b_a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wugtiwm7n"/><path class="qrko3bcjm"/><path class="w301r8b_a"/></g>`,
		"fallback": "kubai-line:tab-group",
	});
}

export default Component;
