import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jt4omzmtj.css';
import '../../css/z/zktovinbx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jt4omzmtj"/><path class="zktovinbx"/></g>`,
		"fallback": "kubai-line:shopping-bag",
	});
}

export default Component;
