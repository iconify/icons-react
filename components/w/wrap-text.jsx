import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r71558bwn.css';
import '../../css/j/j6ravhm0i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r71558bwn"/><path class="j6ravhm0i"/></g>`,
		"fallback": "kubai-line:wrap-text",
	});
}

export default Component;
