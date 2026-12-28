import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jaaw9yb7c.css';
import '../../css/m/mek52ciev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jaaw9yb7c"/><path class="mek52ciev"/></g>`,
		"fallback": "vadivam:squares-exclude",
	});
}

export default Component;
