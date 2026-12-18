import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kwkjvfbky.css';
import '../../css/d/dy4nh4_rv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kwkjvfbky"/><path class="dy4nh4_rv"/></g>`,
		"fallback": "kubai-line:book",
	});
}

export default Component;
