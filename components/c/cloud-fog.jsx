import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dkolhb0kq.css';
import '../../css/w/wg-xf6mvs.css';
import '../../css/j/j2sehxbhd.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dkolhb0kq"/><path class="wg-xf6mvs"/><path class="j2sehxbhd"/></g>`,
		"fallback": "kubai-duotone:cloud-fog",
	});
}

export default Component;
