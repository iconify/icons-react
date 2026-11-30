import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a8w05dbez.css';
import '../../css/i/i-ngd2tkb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="a8w05dbez"/><path class="i-ngd2tkb"/></g>`,
		"fallback": "kubai-line:section",
	});
}

export default Component;
