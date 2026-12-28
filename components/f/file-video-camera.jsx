import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bj1p4waie.css';
import '../../css/y/y74196bux.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bj1p4waie"/><path class="y74196bux"/></g>`,
		"fallback": "vadivam:file-video-camera",
	});
}

export default Component;
