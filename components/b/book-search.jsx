import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pujlsqvqm.css';
import '../../css/r/r07h2y9sm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pujlsqvqm"/><path class="r07h2y9sm"/></g>`,
		"fallback": "vadivam:book-search",
	});
}

export default Component;
