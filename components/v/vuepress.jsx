import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bfc9jm1pj.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bfc9jm1pj"/>`,
		"fallback": "devicon-plain:vuepress",
	});
}

export default Component;
