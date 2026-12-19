import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipso_6cvu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ipso_6cvu"/>`,
		"fallback": "qingicon:refresh-ccw-dollar",
	});
}

export default Component;
