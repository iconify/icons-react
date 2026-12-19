import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wi_b7xu5d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wi_b7xu5d"/>`,
		"fallback": "qingicon:chart-radar-3",
	});
}

export default Component;
