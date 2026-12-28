import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xjqd7ivvf.css';
import '../../css/u/u07_ou-gr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xjqd7ivvf"/><path class="u07_ou-gr"/></g>`,
		"fallback": "vadivam:rocket",
	});
}

export default Component;
