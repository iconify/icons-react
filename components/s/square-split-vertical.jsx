import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wq_8b9x-g.css';
import '../../css/c/cziglibtf.css';
import '../../css/w/weddopsmh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wq_8b9x-g"/><path class="cziglibtf"/><path class="weddopsmh"/></g>`,
		"fallback": "kubai-line:square-split-vertical",
	});
}

export default Component;
