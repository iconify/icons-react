import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/ti6hml45y.css';
import '../../css/i/i7ovd65ik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><ellipse class="ti6hml45y"/><path class="i7ovd65ik"/></g>`,
		"fallback": "meteor-icons:cone",
	});
}

export default Component;
