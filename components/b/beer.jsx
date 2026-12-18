import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/utn3rlavp.css';
import '../../css/w/w4-6m4bzx.css';
import '../../css/v/v5045sb6p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="utn3rlavp"/><path class="w4-6m4bzx"/><path class="v5045sb6p"/></g>`,
		"fallback": "kubai-line:beer",
	});
}

export default Component;
