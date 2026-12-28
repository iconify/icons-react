import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i1u2n9b9a.css';
import '../../css/i/iw372c3di.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="i1u2n9b9a"/><path class="iw372c3di"/></g>`,
		"fallback": "vadivam:list-clock",
	});
}

export default Component;
