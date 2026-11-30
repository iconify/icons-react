import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ywfa-8bzf.css';
import '../../css/s/ss1zmgf-m.css';
import '../../css/y/yl3r1ybde.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ywfa-8bzf"/><path class="ss1zmgf-m"/><path class="yl3r1ybde"/></g>`,
		"fallback": "kubai-line:panel-right-open",
	});
}

export default Component;
