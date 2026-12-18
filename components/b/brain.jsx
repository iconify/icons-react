import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sy-h8y8ls.css';
import '../../css/e/eu3xuou1a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sy-h8y8ls"/><path class="eu3xuou1a"/></g>`,
		"fallback": "kubai-line:brain",
	});
}

export default Component;
