import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gt-x9pbyi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gt-x9pbyi"/>`,
		"fallback": "qingicon:network-switch",
	});
}

export default Component;
