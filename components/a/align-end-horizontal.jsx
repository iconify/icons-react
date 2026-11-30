import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r3af1abja.css';
import '../../css/f/foa5-pg7f.css';
import '../../css/g/g5uql8ufr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r3af1abja"/><path class="foa5-pg7f"/><path class="g5uql8ufr"/></g>`,
		"fallback": "kubai-line:align-end-horizontal",
	});
}

export default Component;
