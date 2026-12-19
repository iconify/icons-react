import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j6sf4n49p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j6sf4n49p"/>`,
		"fallback": "qingicon:pencil",
	});
}

export default Component;
