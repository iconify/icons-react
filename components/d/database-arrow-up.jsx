import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wmxjto6az.css';
import '../../css/k/kx947kb1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wmxjto6az"/><path class="kx947kb1m"/></g>`,
		"fallback": "vadivam:database-arrow-up",
	});
}

export default Component;
