import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k5yr8tbfe.css';
import '../../css/l/l_r3quv5p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="k5yr8tbfe"/><path class="l_r3quv5p"/></g>`,
		"fallback": "kubai-line:pencil-cup",
	});
}

export default Component;
