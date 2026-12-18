import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nsom3si1x.css';
import '../../css/a/aa-m_tq3b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nsom3si1x"/><path class="aa-m_tq3b"/></g>`,
		"fallback": "kubai-line:chevrons-up",
	});
}

export default Component;
