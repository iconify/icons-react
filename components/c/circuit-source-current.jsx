import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xjk2ptx8k.css';
import '../../css/b/buqmkq1by.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xjk2ptx8k"/><path class="buqmkq1by"/></g>`,
		"fallback": "tabler:circuit-source-current",
	});
}

export default Component;
