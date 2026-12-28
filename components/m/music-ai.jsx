import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rwjyekpzw.css';
import '../../css/w/wdomd2bmg.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rwjyekpzw"/><path class="wdomd2bmg"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:music-ai",
	});
}

export default Component;
