import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/p9gge1r1o.css';
import '../../css/e/exz0rubou.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="p9gge1r1o"/><path transform="translate(-.664 -.664)scale(1.083)" class="exz0rubou"/></g>`,
		"fallback": "kubai-duotone:undo",
	});
}

export default Component;
