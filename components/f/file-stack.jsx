import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q183abo9b.css';
import '../../css/y/yf_2jfngg.css';
import '../../css/x/x9gdsovav.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="q183abo9b"/><path class="yf_2jfngg"/><path class="x9gdsovav"/></g>`,
		"fallback": "kubai-line:file-stack",
	});
}

export default Component;
