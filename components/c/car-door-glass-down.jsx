import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mu46dpbqk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mu46dpbqk"/>`,
		"fallback": "qingicon:car-door-glass-down",
	});
}

export default Component;
