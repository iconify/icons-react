import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zkdeksfep.css';
import '../../css/p/pc7lu9bzt.css';
import '../../css/z/zxm3gfb5r.css';
import '../../css/j/jhwmw0s9d.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zkdeksfep"/><path class="pc7lu9bzt"/><path class="zxm3gfb5r"/><path class="jhwmw0s9d"/></g>`,
		"fallback": "kubai-duotone:keyboard",
	});
}

export default Component;
