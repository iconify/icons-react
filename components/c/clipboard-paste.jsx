import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b84jhpkfl.css';
import '../../css/h/hz8wvvbco.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="b84jhpkfl"/><path class="hz8wvvbco"/></g>`,
		"fallback": "vadivam:clipboard-paste",
	});
}

export default Component;
