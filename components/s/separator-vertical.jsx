import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jy2u6qbys.css';
import '../../css/b/bywsbzb1w.css';
import '../../css/y/ysq1heb7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jy2u6qbys"/><path class="bywsbzb1w"/><path class="ysq1heb7i"/></g>`,
		"fallback": "kubai-line:separator-vertical",
	});
}

export default Component;
