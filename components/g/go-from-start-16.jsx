import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aaga4_c5d.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aaga4_c5d"/>`,
		"fallback": "qlementine-icons:go-from-start-16",
	});
}

export default Component;
