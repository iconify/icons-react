import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yuin8rbif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yuin8rbif"/>`,
		"fallback": "qingicon:lightbulb-filament",
	});
}

export default Component;
