import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wugtiwm7n.css';
import '../../css/e/enkhqobha.css';
import '../../css/e/e-2dyu25m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wugtiwm7n"/><path class="enkhqobha"/><path class="e-2dyu25m"/></g>`,
		"fallback": "kubai-line:credit-card",
	});
}

export default Component;
