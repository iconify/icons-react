import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tj1xulb2o.css';
import '../../css/z/zj4zb8bbp.css';
import '../../css/f/f4f_17b1r.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tj1xulb2o"/><path class="zj4zb8bbp"/><path class="f4f_17b1r"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:clipboard-ai",
	});
}

export default Component;
