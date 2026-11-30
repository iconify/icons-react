import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l436t-0ob.css';
import '../../css/x/x7qi4p8io.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path transform="matrix(1 0 0 -1 0 24)" class="l436t-0ob"/><path class="x7qi4p8io"/></g>`,
		"fallback": "kubai-line:spade",
	});
}

export default Component;
