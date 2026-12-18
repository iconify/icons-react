import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uxh0he7ui.css';
import '../../css/f/fjkguwbim.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uxh0he7ui"/><path class="fjkguwbim"/></g>`,
		"fallback": "biskit:message-bubble-add",
	});
}

export default Component;
