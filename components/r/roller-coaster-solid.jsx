import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qa72k9q3p.css';
import '../../css/j/jgjdjibvz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qa72k9q3p wm-k"/><path class="jgjdjibvz wm-s"/></g>`,
		"fallback": "withicons:roller-coaster-solid",
	});
}

export default Component;
