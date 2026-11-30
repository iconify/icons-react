import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/ghl3t9byh.css';
import '../../css/d/dc8r011fb.css';
import '../../css/d/dmlf-rbhg.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="ghl3t9byh"/><path transform="translate(-.664 -.664)scale(1.083)" class="dc8r011fb"/><path transform="translate(-.664 -.664)scale(1.083)" class="dmlf-rbhg"/></g>`,
		"fallback": "kubai-duotone:strawberry",
	});
}

export default Component;
