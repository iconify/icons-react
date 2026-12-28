import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/le2ig6bze.css';
import '../../css/d/d6buirb7u.css';
import '../../css/l/lki3cbc3s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="le2ig6bze"/><path class="d6buirb7u"/><path class="lki3cbc3s"/></g>`,
		"fallback": "vadivam:book-a",
	});
}

export default Component;
