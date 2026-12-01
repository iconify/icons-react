import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kxup2lb5b.css';
import '../../css/b/b9yascbre.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kxup2lb5b"/><path class="b9yascbre"/></g>`,
		"fallback": "tabler:time-duration-60-filled",
	});
}

export default Component;
