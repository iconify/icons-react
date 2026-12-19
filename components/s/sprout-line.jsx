import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dnco7ubyl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dnco7ubyl"/>`,
		"fallback": "qingicon:sprout-line",
	});
}

export default Component;
