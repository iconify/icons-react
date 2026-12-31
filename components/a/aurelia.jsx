import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yo5biqb0q.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yo5biqb0q"/>`,
		"fallback": "devicon-plain:aurelia",
	});
}

export default Component;
