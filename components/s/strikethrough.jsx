import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bd-89hbqo.css';
import '../../css/t/tjutxbbqq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bd-89hbqo"/><path class="tjutxbbqq"/></g>`,
		"fallback": "kubai-line:strikethrough",
	});
}

export default Component;
