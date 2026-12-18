import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xjear2b5z.css';
import '../../css/w/wmwivkb3v.css';
import '../../css/j/j7z5k94uq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xjear2b5z"/><path class="wmwivkb3v"/><path class="j7z5k94uq"/></g>`,
		"fallback": "kubai-line:ligature",
	});
}

export default Component;
