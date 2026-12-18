import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/ns__efbld.css';
import '../../css/j/jned9gb2l.css';
import '../../css/j/j0zxf3izh.css';
import '../../css/m/mfyqsxblc.css';
import '../../css/u/umxpu-d2q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ns__efbld"/><path class="jned9gb2l"/><path class="j0zxf3izh"/><path class="mfyqsxblc"/><path class="umxpu-d2q"/></g>`,
		"fallback": "kubai-line:fullscreen",
	});
}

export default Component;
