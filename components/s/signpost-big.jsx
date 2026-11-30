import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h3n8a8vom.css';
import '../../css/z/z4kgfo5_t.css';
import '../../css/k/khcmxib2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="h3n8a8vom"/><path class="z4kgfo5_t"/><path class="khcmxib2w"/></g>`,
		"fallback": "kubai-line:signpost-big",
	});
}

export default Component;
