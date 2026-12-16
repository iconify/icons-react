import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yc3g08izg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm-k yc3g08izg"/>`,
		"fallback": "withicons:hand-helping-gloss",
	});
}

export default Component;
