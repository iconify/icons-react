import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v0mt4jbvi.css';
import '../../css/t/tuv6k0bcf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="v0mt4jbvi"/><path class="tuv6k0bcf"/></g>`,
		"fallback": "kubai-line:airplay",
	});
}

export default Component;
