import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eogf80bdx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eogf80bdx"/>`,
		"fallback": "qingicon:home-smile",
	});
}

export default Component;
