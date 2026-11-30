import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d5299rerk.css';
import '../../css/s/s87-ewoul.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="d5299rerk"/><path class="s87-ewoul"/></g>`,
		"fallback": "kubai-line:running-shoe",
	});
}

export default Component;
