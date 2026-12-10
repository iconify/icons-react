import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w8bx-40kr.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w8bx-40kr"/>`,
		"fallback": "devicon:sonarqubecloud",
	});
}

export default Component;
