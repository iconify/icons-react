import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/r/rlmvx-p4b.css';
import '../../css/z/zy__arqvw.css';
import '../../css/a/aao6y2sun.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="rlmvx-p4b wm-shadow"/><path class="wm-shadow zy__arqvw"/><path class="aao6y2sun"/></g>`,
		"fallback": "withicons-brutal:spider-web",
	});
}

export default Component;
