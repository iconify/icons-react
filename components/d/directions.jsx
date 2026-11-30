import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/glra_hbrb.css';
import '../../css/d/d3yk2r4gm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="glra_hbrb"/><path class="d3yk2r4gm"/></g>`,
		"fallback": "kubai-line:directions",
	});
}

export default Component;
