import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/as7u5acup.css';
import '../../css/v/v3iut9t1x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="as7u5acup"/><path class="v3iut9t1x"/></g>`,
		"fallback": "kubai-line:octagon-x",
	});
}

export default Component;
