import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cjdqarb3i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cjdqarb3i"/>`,
		"fallback": "qingicon:indent-decrease",
	});
}

export default Component;
