import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m8cf4vb5m.css';
import '../../css/q/qz1e821hb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m8cf4vb5m"/><path class="qz1e821hb"/></g>`,
		"fallback": "kubai-line:arrow-right-from-line",
	});
}

export default Component;
