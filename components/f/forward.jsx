import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dsqtx8baf.css';
import '../../css/p/ph0oujbaz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dsqtx8baf"/><path class="ph0oujbaz"/></g>`,
		"fallback": "kubai-line:forward",
	});
}

export default Component;
