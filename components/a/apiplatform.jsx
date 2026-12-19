import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cti094bbr.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cti094bbr"/>`,
		"fallback": "devicon-plain:apiplatform",
	});
}

export default Component;
