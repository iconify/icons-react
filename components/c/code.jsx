import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mxbpowiqf.css';
import '../../css/r/rpk3i-byh.css';
import '../../css/j/jj9e1vb3a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mxbpowiqf"/><path class="rpk3i-byh"/><path class="jj9e1vb3a"/></g>`,
		"fallback": "kubai-line:code",
	});
}

export default Component;
