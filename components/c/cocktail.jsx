import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vt7w4bc8y.css';
import '../../css/i/ipygq_b1y.css';
import '../../css/w/wjlse2b6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vt7w4bc8y"/><path class="ipygq_b1y"/><path class="wjlse2b6h"/></g>`,
		"fallback": "kubai-line:cocktail",
	});
}

export default Component;
