import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kz0k30bvf.css';
import '../../css/y/yq_-r-b7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kz0k30bvf"/><path class="yq_-r-b7t"/></g>`,
		"fallback": "kubai-line:chevrons-left-right",
	});
}

export default Component;
