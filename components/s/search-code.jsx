import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fi-32k4bx.css';
import '../../css/e/eh38mgbok.css';
import '../../css/f/f-hv-ob7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fi-32k4bx"/><path class="eh38mgbok"/><path class="f-hv-ob7x"/></g>`,
		"fallback": "kubai-line:search-code",
	});
}

export default Component;
