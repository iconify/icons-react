import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p92j_lbvp.css';
import '../../css/m/mhxppl8az.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="p92j_lbvp"/><path class="mhxppl8az"/></g>`,
		"fallback": "kubai-line:flag-triangle",
	});
}

export default Component;
