import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gjb8kjwdj.css';
import '../../css/t/tuikpebik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gjb8kjwdj"/><path class="tuikpebik"/></g>`,
		"fallback": "kubai-line:table-of-contents",
	});
}

export default Component;
