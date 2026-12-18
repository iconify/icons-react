import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jiqihx41d.css';
import '../../css/t/t962p-btk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jiqihx41d"/><path class="t962p-btk"/></g>`,
		"fallback": "kubai-line:club",
	});
}

export default Component;
