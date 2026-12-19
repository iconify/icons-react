import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zpqp8ub3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zpqp8ub3d"/>`,
		"fallback": "qingicon:window-glass",
	});
}

export default Component;
