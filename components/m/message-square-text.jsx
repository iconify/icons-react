import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vzib0mbpa.css';
import '../../css/n/n7o2wnzsv.css';
import '../../css/w/wly9xzb8r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vzib0mbpa"/><path class="n7o2wnzsv"/><path class="wly9xzb8r"/></g>`,
		"fallback": "kubai-line:message-square-text",
	});
}

export default Component;
