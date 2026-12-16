import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v6bd9gbhw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v6bd9gbhw wm-k"/>`,
		"fallback": "withicons:hand-metal-solid",
	});
}

export default Component;
