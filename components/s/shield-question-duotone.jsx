import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/igvq46z4m.css';
import '../../css/s/s66c6acip.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="igvq46z4m"/><path class="s66c6acip"/></g>`,
		"fallback": "pullo:shield-question-duotone",
	});
}

export default Component;
