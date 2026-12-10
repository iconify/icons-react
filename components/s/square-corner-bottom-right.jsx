import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vbmz4_5ve.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vbmz4_5ve"/>`,
		"fallback": "tabler:square-corner-bottom-right",
	});
}

export default Component;
