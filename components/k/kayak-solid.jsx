import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k80pidc7i.css';
import '../../css/e/eojtpktux.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k80pidc7i wm-k"/><path class="eojtpktux wm-a"/></g>`,
		"fallback": "withicons:kayak-solid",
	});
}

export default Component;
