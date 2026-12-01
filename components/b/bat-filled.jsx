import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xz09itbqu.css';
import '../../css/b/b3j7bcbcz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xz09itbqu"/><path class="b3j7bcbcz"/></g>`,
		"fallback": "tabler:bat-filled",
	});
}

export default Component;
