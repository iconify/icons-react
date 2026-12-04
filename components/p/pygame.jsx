import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y13wbxbbm.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y13wbxbbm"/>`,
		"fallback": "devicon-plain:pygame",
	});
}

export default Component;
