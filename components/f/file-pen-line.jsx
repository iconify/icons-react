import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rce7wz03a.css';
import '../../css/a/a33-2tbna.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rce7wz03a"/><path class="a33-2tbna"/></g>`,
		"fallback": "vadivam:file-pen-line",
	});
}

export default Component;
