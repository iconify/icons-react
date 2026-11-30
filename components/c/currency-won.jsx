import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u9-e0xb4r.css';
import '../../css/p/pnyhk2b5t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="u9-e0xb4r"/><path class="pnyhk2b5t"/></g>`,
		"fallback": "kubai-line:currency-won",
	});
}

export default Component;
