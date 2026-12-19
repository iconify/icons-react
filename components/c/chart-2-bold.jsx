import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/db8v5hb4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="db8v5hb4a"/>`,
		"fallback": "fmicon:chart-2-bold",
	});
}

export default Component;
