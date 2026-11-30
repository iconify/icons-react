import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fn5-htb4d.css';
import '../../css/c/ctiz7ac-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fn5-htb4d"/><path class="ctiz7ac-d"/></g>`,
		"fallback": "kubai-line:stylus",
	});
}

export default Component;
