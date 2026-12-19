import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/js2c65b0a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="js2c65b0a"/>`,
		"fallback": "qingicon:square-align-vert-bl",
	});
}

export default Component;
