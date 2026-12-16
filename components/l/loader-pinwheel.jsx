import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/k0-mmaber.css';
import '../../css/t/tp36zbcnv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="k0-mmaber"/><path class="tp36zbcnv"/></g>`,
		"fallback": "withicons-bauhaus:loader-pinwheel",
	});
}

export default Component;
