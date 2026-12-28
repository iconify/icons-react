import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rmnu7zcsq.css';
import '../../css/b/bi1179zyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rmnu7zcsq"/><path class="bi1179zyk"/></g>`,
		"fallback": "vadivam:turtle",
	});
}

export default Component;
