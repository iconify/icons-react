import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gxl0y7xgu.css';
import '../../css/o/oqdrydbfp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gxl0y7xgu"/><path class="oqdrydbfp"/></g>`,
		"fallback": "kubai-line:tent",
	});
}

export default Component;
