import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/ni1-61bnj.css';
import '../../css/f/f2nbunb6c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ni1-61bnj"/><path class="f2nbunb6c"/></g>`,
		"fallback": "kubai-line:street-lamp",
	});
}

export default Component;
