import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bcnnz3ito.css';
import '../../css/z/z3sp7-bwi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bcnnz3ito"/><path class="z3sp7-bwi"/></g>`,
		"fallback": "kubai-line:chevrons-down",
	});
}

export default Component;
