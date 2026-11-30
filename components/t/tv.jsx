import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tjtd--btk.css';
import '../../css/l/lpppeachi.css';
import '../../css/i/ic4f-ob-b.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tjtd--btk"/><path class="lpppeachi"/><path class="ic4f-ob-b"/></g>`,
		"fallback": "kubai-duotone:tv",
	});
}

export default Component;
