import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/ls7ujjblf.css';
import '../../css/r/rbf9ilbwj.css';
import '../../css/w/woizx6ort.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ls7ujjblf"/><path class="rbf9ilbwj"/><path class="woizx6ort"/></g>`,
		"fallback": "kubai-line:file-warning",
	});
}

export default Component;
