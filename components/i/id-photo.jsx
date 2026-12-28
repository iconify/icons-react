import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bo3pwvbfj.css';
import '../../css/h/hwrjmks1c.css';
import '../../css/f/fkf1q0bae.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bo3pwvbfj"/><path class="hwrjmks1c"/><path class="fkf1q0bae"/></g>`,
		"fallback": "kubai-line:id-photo",
	});
}

export default Component;
