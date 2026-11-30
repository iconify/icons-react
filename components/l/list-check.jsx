import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n4bk8xbmp.css';
import '../../css/d/d1hzmpbhx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n4bk8xbmp"/><path class="d1hzmpbhx"/></g>`,
		"fallback": "kubai-line:list-check",
	});
}

export default Component;
