import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/su8_q7bdd.css';
import '../../css/l/l85cs3lus.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="su8_q7bdd"/><path class="l85cs3lus"/></g>`,
		"fallback": "vadivam:tractor",
	});
}

export default Component;
