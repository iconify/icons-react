import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ix4xzbcsc.css';
import '../../css/f/f4f_17b1r.css';
import '../../css/r/r-fd_tbcc.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ix4xzbcsc"/><path class="f4f_17b1r"/><path class="r-fd_tbcc"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:file-text-ai",
	});
}

export default Component;
