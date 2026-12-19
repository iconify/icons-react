import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/abwa4u3ye.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="abwa4u3ye"/>`,
		"fallback": "qingicon:square-align-vert-br",
	});
}

export default Component;
