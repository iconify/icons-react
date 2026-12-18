import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fjhgldbcm.css';
import '../../css/e/eagb2pbzs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fjhgldbcm"/><path class="eagb2pbzs"/></g>`,
		"fallback": "kubai-line:signpost",
	});
}

export default Component;
