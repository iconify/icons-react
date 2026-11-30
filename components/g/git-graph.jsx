import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/blq2_mb8m.css';
import '../../css/s/sc9v0lbtr.css';
import '../../css/k/kgruz3b5z.css';
import '../../css/z/zlgb32lga.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="blq2_mb8m"/><path class="sc9v0lbtr"/><path class="kgruz3b5z"/><path class="zlgb32lga"/></g>`,
		"fallback": "kubai-line:git-graph",
	});
}

export default Component;
