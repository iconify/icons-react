import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kph2e-b8a.css';
import '../../css/a/a98dt0a0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kph2e-b8a"/><path class="a98dt0a0o"/></g>`,
		"fallback": "kubai-line:e-reader",
	});
}

export default Component;
