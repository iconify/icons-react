import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ev0ziij_c.css';
import '../../css/i/iok3oob5z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ev0ziij_c"/><path class="iok3oob5z"/></g>`,
		"fallback": "kubai-line:text-initial",
	});
}

export default Component;
