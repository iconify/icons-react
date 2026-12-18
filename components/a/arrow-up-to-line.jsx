import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/eglx4kz2r.css';
import '../../css/r/ra_yhxatt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="eglx4kz2r"/><path class="ra_yhxatt"/></g>`,
		"fallback": "kubai-line:arrow-up-to-line",
	});
}

export default Component;
