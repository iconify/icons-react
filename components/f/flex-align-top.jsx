import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e1ccb92oq.css';
import '../../css/f/f581s6b8a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e1ccb92oq"/><path class="f581s6b8a"/></g>`,
		"fallback": "biskit:flex-align-top",
	});
}

export default Component;
