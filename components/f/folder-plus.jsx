import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h56jmu7-w.css';
import '../../css/x/xnsvfbbzp.css';
import '../../css/a/a1xqah9ov.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="h56jmu7-w"/><path class="xnsvfbbzp"/><path class="a1xqah9ov"/></g>`,
		"fallback": "kubai-line:folder-plus",
	});
}

export default Component;
