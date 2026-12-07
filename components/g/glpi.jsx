import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oy5q6nb3c.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oy5q6nb3c"/>`,
		"fallback": "devicon-plain:glpi",
	});
}

export default Component;
