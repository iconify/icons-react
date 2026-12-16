import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/i2uppq5iu.css';
import '../../css/x/x0d1-cb_u.css';
import '../../css/q/qgay057ig.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="i2uppq5iu"/><path class="x0d1-cb_u"/><path class="qgay057ig"/></g>`,
		"fallback": "withicons-bauhaus:person-dancing",
	});
}

export default Component;
