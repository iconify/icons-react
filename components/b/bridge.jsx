import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j81-ceb4h.css';
import '../../css/d/dvttm0e6a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="j81-ceb4h"/><path class="dvttm0e6a"/></g>`,
		"fallback": "kubai-line:bridge",
	});
}

export default Component;
