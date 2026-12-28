import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gqvl_fi6k.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gqvl_fi6k"/>`,
		"fallback": "devicon-plain:testcafe",
	});
}

export default Component;
