import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iwjc4wwhe.css';
import '../../css/q/q2r7mbbay.css';
import '../../css/d/dsj0e2bky.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="iwjc4wwhe"/><path class="q2r7mbbay"/><path class="dsj0e2bky"/></g>`,
		"fallback": "vadivam:clipboard-clock",
	});
}

export default Component;
