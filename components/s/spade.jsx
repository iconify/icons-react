import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w0qdgqbdf.css';
import '../../css/c/cpr0aob3c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path transform="matrix(1 0 0 -1 0 24)" class="w0qdgqbdf"/><path class="cpr0aob3c"/></g>`,
		"fallback": "kubai-line:spade",
	});
}

export default Component;
