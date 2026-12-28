import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sizhfvb5a.css';
import '../../css/h/hi1ilftrj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sizhfvb5a"/><path class="hi1ilftrj"/></g>`,
		"fallback": "vadivam:package-arrow-bend-up-left",
	});
}

export default Component;
