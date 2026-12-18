import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/chip62oid.css';
import '../../css/e/ebeyj1bok.css';
import '../../css/s/sk3h7-bhr.css';
import '../../css/h/hbskp4bio.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="chip62oid"/><path class="ebeyj1bok"/><path class="sk3h7-bhr"/><path class="hbskp4bio"/></g>`,
		"fallback": "kubai-line:whiteboard",
	});
}

export default Component;
