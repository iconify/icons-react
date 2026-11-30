import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jy2u6qbys.css';
import '../../css/p/peybf700p.css';
import '../../css/n/nf4sjebmm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jy2u6qbys"/><path class="peybf700p"/><path class="nf4sjebmm"/></g>`,
		"fallback": "kubai-line:arrows-to-axis-horizontal",
	});
}

export default Component;
