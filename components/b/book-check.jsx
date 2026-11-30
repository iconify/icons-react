import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/ccaeoqbuz.css';
import '../../css/g/gs72rabhy.css';
import '../../css/w/wy_67ibjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ccaeoqbuz"/><path class="gs72rabhy"/><path class="wy_67ibjc"/></g>`,
		"fallback": "kubai-line:book-check",
	});
}

export default Component;
