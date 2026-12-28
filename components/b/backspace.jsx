import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f2ru1qb7l.css';
import '../../css/y/ysfpg8bbv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f2ru1qb7l"/><path class="ysfpg8bbv"/></g>`,
		"fallback": "kubai-line:backspace",
	});
}

export default Component;
