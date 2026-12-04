import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tb2bt3bvc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tb2bt3bvc"/>`,
		"fallback": "cbi:3d-printer-extruder",
	});
}

export default Component;
