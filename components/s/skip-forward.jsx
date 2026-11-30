import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y0s9gcl0n.css';
import '../../css/q/qq1frkbjy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y0s9gcl0n"/><path class="qq1frkbjy"/></g>`,
		"fallback": "kubai-line:skip-forward",
	});
}

export default Component;
