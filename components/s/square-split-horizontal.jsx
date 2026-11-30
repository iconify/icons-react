import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oh8j8ub2v.css';
import '../../css/k/kqsazpb5c.css';
import '../../css/j/jy2u6qbys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="oh8j8ub2v"/><path class="kqsazpb5c"/><path class="jy2u6qbys"/></g>`,
		"fallback": "kubai-line:square-split-horizontal",
	});
}

export default Component;
