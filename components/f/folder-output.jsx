import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/h/h7usn-90a.css';
import '../../css/s/s4s-amnqt.css';
import '../../css/v/ve2t21b4f.css';
import '../../css/y/ywqlv1vhu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="h7usn-90a wm-shadow"/><path class="s4s-amnqt wm-shadow"/><path class="ve2t21b4f"/><path class="ywqlv1vhu"/></g>`,
		"fallback": "withicons-brutal:folder-output",
	});
}

export default Component;
