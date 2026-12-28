import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/ls7ujjblf.css';
import '../../css/c/cn38fcc6w.css';
import '../../css/x/x1vu5oo4m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ls7ujjblf"/><path class="cn38fcc6w"/><path class="x1vu5oo4m"/></g>`,
		"fallback": "kubai-line:file-audio",
	});
}

export default Component;
