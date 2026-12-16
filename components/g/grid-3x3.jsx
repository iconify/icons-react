import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/kawjkspap.css';
import '../../css/q/qwha9c6cw.css';
import '../../css/t/ta-i0abqo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="kawjkspap"/><path class="qwha9c6cw"/><path class="ta-i0abqo"/></g>`,
		"fallback": "withicons-bauhaus:grid-3x3",
	});
}

export default Component;
