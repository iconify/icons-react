import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i--fpj3jz.css';
import '../../css/c/cd6n7obgt.css';
import '../../css/d/d9jm4geeb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="i--fpj3jz"/><path class="cd6n7obgt"/><path class="d9jm4geeb"/></g>`,
		"fallback": "kubai-line:desk-lamp",
	});
}

export default Component;
