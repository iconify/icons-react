import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lzcmj4b4k.css';
import '../../css/g/gpieihboy.css';
import '../../css/d/dav13gmhz.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lzcmj4b4k"/><path class="gpieihboy"/><path class="dav13gmhz"/></g>`,
		"fallback": "kubai-duotone:drill",
	});
}

export default Component;
