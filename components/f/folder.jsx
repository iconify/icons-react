import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fb5ijdb9r.css';
import '../../css/q/qnmuotblz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fb5ijdb9r"/><path class="qnmuotblz"/></g>`,
		"fallback": "kubai-line:folder",
	});
}

export default Component;
