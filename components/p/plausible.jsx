import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dx44yc1rl.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dx44yc1rl"/>`,
		"fallback": "devicon-plain:plausible",
	});
}

export default Component;
