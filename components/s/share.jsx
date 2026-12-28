import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zbvzl2evp.css';
import '../../css/d/dzl4pccjb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zbvzl2evp"/><path class="dzl4pccjb"/></g>`,
		"fallback": "kubai-line:share",
	});
}

export default Component;
