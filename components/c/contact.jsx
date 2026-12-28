import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p1mkbdr_s.css';
import '../../css/v/v7svicbtl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="p1mkbdr_s"/><path class="v7svicbtl"/></g>`,
		"fallback": "vadivam:contact",
	});
}

export default Component;
