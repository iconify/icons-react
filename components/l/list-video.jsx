import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/gylb6gm8t.css';
import '../../css/d/d-qokc-ki.css';
import '../../css/i/ik__1zb7z.css';
import '../../css/g/g1r535bnx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="gylb6gm8t wm-shadow"/><path class="d-qokc-ki wm-shadow"/><path class="ik__1zb7z"/><path class="g1r535bnx"/></g>`,
		"fallback": "withicons-brutal:list-video",
	});
}

export default Component;
