import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xaqlc_bwo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xaqlc_bwo"/>`,
		"fallback": "lucide:app-window-x",
	});
}

export default Component;
