import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/ljeluh38y.css';
import '../../css/o/ohh44cbho.css';
import '../../css/q/qmmv7qbmh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ljeluh38y"/><path class="ohh44cbho"/><path class="qmmv7qbmh"/></g>`,
		"fallback": "withicons-bauhaus:send-to-back",
	});
}

export default Component;
