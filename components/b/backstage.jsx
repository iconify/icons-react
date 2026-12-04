import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kzwcc_y7o.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kzwcc_y7o"/>`,
		"fallback": "devicon:backstage",
	});
}

export default Component;
