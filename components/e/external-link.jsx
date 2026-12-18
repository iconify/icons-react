import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/blubr3k9d.css';
import '../../css/l/l8wv9ebvw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="blubr3k9d"/><path class="l8wv9ebvw"/></g>`,
		"fallback": "kubai-line:external-link",
	});
}

export default Component;
