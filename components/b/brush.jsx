import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gpq_ehbkx.css';
import '../../css/i/i2rejkqmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gpq_ehbkx"/><path class="i2rejkqmb"/></g>`,
		"fallback": "kubai-line:brush",
	});
}

export default Component;
