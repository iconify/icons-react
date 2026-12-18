import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/absdc6wbh.css';
import '../../css/b/bxn3fybiz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="absdc6wbh"/><path class="bxn3fybiz"/></g>`,
		"fallback": "kubai-line:pause",
	});
}

export default Component;
