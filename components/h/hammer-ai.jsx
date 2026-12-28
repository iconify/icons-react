import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qn8oqm5mr.css';
import '../../css/x/x549ggjac.css';
import '../../css/j/jpu8wybpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qn8oqm5mr"/><path class="x549ggjac"/><path class="jpu8wybpy"/></g>`,
		"fallback": "kubai-line:hammer-ai",
	});
}

export default Component;
