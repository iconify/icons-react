import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mjnmcjb4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mjnmcjb4a"/>`,
		"fallback": "qingicon:gender-female",
	});
}

export default Component;
