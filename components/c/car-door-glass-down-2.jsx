import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/es-on3ibn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="es-on3ibn"/>`,
		"fallback": "qingicon:car-door-glass-down-2",
	});
}

export default Component;
