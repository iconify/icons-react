import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cxk9fgbrd.css';
import '../../css/s/s0x_det9s.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cxk9fgbrd"/><path clip-rule="evenodd" class="s0x_det9s"/>`,
		"fallback": "qlementine-icons:tortoise-16",
	});
}

export default Component;
