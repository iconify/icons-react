import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rdwq_xvlp.css';
import '../../css/k/kghv86bgf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rdwq_xvlp"/><path class="kghv86bgf"/></g>`,
		"fallback": "kubai-line:chart-histogram",
	});
}

export default Component;
