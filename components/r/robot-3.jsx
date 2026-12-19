import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/spa5egc8v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="spa5egc8v"/>`,
		"fallback": "qingicon:robot-3",
	});
}

export default Component;
