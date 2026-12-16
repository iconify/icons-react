import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zpuoxbmnm.css';
import '../../css/w/wngkapyij.css';
import '../../css/r/rq7yr5bgx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="zpuoxbmnm"/><path class="wngkapyij"/><path class="rq7yr5bgx"/></g>`,
		"fallback": "withicons-bauhaus:blinds",
	});
}

export default Component;
