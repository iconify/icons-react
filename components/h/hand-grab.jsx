import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l3yf0kb9l.css';
import '../../css/w/wh0bo2bro.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="l3yf0kb9l"/><path class="wh0bo2bro"/></g>`,
		"fallback": "kubai-line:hand-grab",
	});
}

export default Component;
