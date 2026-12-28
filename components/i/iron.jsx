import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nmb35acnp.css';
import '../../css/d/deec9_byz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nmb35acnp"/><path class="deec9_byz"/></g>`,
		"fallback": "kubai-line:iron",
	});
}

export default Component;
