import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lt20cnbam.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lt20cnbam"/>`,
		"fallback": "devicon-plain:firefox",
	});
}

export default Component;
