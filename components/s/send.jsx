import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zlz-54bza.css';
import '../../css/f/f8q5_cnmp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zlz-54bza"/><path class="f8q5_cnmp"/></g>`,
		"fallback": "kubai-line:send",
	});
}

export default Component;
