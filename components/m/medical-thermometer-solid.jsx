import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a5qsp3b6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a5qsp3b6z"/>`,
		"fallback": "pikaicons:medical-thermometer-solid",
	});
}

export default Component;
