import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qa3dah4wq.css';
import '../../css/h/hci268bmq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qa3dah4wq"/><path class="hci268bmq"/></g>`,
		"fallback": "vadivam:package-check",
	});
}

export default Component;
