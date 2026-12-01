import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d1qhsccft.css';
import '../../css/b/b3tbsab1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d1qhsccft"/><path class="b3tbsab1q"/></g>`,
		"fallback": "tabler:creative-commons-zero-filled",
	});
}

export default Component;
