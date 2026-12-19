import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fcz1ehrwp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fcz1ehrwp"/>`,
		"fallback": "siunta:box-open",
	});
}

export default Component;
