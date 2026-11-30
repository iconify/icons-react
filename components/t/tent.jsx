import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kkie6vh9p.css';
import '../../css/f/f3vmadj0f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kkie6vh9p"/><path class="f3vmadj0f"/></g>`,
		"fallback": "kubai-line:tent",
	});
}

export default Component;
