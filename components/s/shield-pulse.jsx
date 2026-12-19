import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s5bbut9fi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s5bbut9fi"/>`,
		"fallback": "qingicon:shield-pulse",
	});
}

export default Component;
