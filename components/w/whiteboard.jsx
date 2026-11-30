import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/ademoobzz.css';
import '../../css/f/fhs0ucwcy.css';
import '../../css/c/c5rm488bv.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ademoobzz"/><path class="fhs0ucwcy"/><path class="c5rm488bv"/></g>`,
		"fallback": "kubai-duotone:whiteboard",
	});
}

export default Component;
