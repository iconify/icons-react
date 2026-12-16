import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/i/in1hu37io.css';
import '../../css/b/b61qlwxgh.css';
import '../../css/a/aav2kvbjm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="in1hu37io wm-shadow"/><path class="b61qlwxgh wm-shadow"/><path class="aav2kvbjm"/></g>`,
		"fallback": "withicons-brutal:scan-line",
	});
}

export default Component;
