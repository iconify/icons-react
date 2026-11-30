import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iy1p1vhxy.css';
import '../../css/n/np7gywwgf.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="iy1p1vhxy"/><path class="np7gywwgf"/></g>`,
		"fallback": "kubai-duotone:loader",
	});
}

export default Component;
