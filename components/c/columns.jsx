import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n43rmlbbs.css';
import '../../css/h/hnjtyhbct.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><rect class="n43rmlbbs"/><path class="hnjtyhbct"/></g>`,
		"fallback": "meteor-icons:columns",
	});
}

export default Component;
