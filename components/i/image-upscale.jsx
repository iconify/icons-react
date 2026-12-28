import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nhvmnbc_l.css';
import '../../css/e/ea-w0acgl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nhvmnbc_l"/><path class="ea-w0acgl"/></g>`,
		"fallback": "vadivam:image-upscale",
	});
}

export default Component;
