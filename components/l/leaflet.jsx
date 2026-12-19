import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ekh-mf05e.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ekh-mf05e"/>`,
		"fallback": "devicon-plain:leaflet",
	});
}

export default Component;
