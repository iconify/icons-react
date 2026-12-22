import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/te53p8xwp.css';
import '../../css/j/j6jyf4bjt.css';
import '../../css/m/malb4dbgy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="te53p8xwp"/><path class="j6jyf4bjt"/><path class="malb4dbgy"/></g>`,
		"fallback": "kubai-line:square-pen",
	});
}

export default Component;
