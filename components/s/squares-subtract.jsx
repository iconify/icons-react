import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xixgeculc.css';
import '../../css/l/l9740rbic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xixgeculc"/><path class="l9740rbic"/></g>`,
		"fallback": "kubai-line:squares-subtract",
	});
}

export default Component;
