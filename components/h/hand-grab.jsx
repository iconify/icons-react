import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x6ct3dbzc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm-k x6ct3dbzc"/>`,
		"fallback": "withicons:hand-grab",
	});
}

export default Component;
