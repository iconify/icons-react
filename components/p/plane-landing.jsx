import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n3n0ydboy.css';
import '../../css/n/nss6hmbwl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n3n0ydboy"/><path class="nss6hmbwl"/></g>`,
		"fallback": "kubai-line:plane-landing",
	});
}

export default Component;
