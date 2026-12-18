import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/idpbd7_9k.css';
import '../../css/e/enkhqobha.css';
import '../../css/e/e-2dyu25m.css';
import '../../css/m/mvd0ddb6b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="idpbd7_9k"/><path class="enkhqobha"/><path class="e-2dyu25m"/><path class="mvd0ddb6b"/></g>`,
		"fallback": "kubai-line:credit-card-plus",
	});
}

export default Component;
