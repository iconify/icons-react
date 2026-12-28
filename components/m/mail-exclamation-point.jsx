import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hujj1apzo.css';
import '../../css/g/gszzq6noe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hujj1apzo"/><path class="gszzq6noe"/></g>`,
		"fallback": "vadivam:mail-exclamation-point",
	});
}

export default Component;
