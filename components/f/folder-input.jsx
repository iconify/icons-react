import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/u/u-k3uceih.css';
import '../../css/k/kemmnr5_h.css';
import '../../css/h/hrzn1p6kr.css';
import '../../css/z/zqpkgrgzq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="u-k3uceih wm-shadow"/><path class="kemmnr5_h wm-shadow"/><path class="hrzn1p6kr"/><path class="zqpkgrgzq"/></g>`,
		"fallback": "withicons-brutal:folder-input",
	});
}

export default Component;
