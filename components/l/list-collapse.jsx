import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/welj9p9oe.css';
import '../../css/z/z4os3xbux.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="welj9p9oe"/><path class="z4os3xbux"/></g>`,
		"fallback": "withicons-bauhaus:list-collapse",
	});
}

export default Component;
