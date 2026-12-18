import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vdyyh3bfp.css';
import '../../css/l/ly1_meb1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vdyyh3bfp"/><path class="ly1_meb1q"/></g>`,
		"fallback": "kubai-line:mirror",
	});
}

export default Component;
