import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/at8i007ff.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="at8i007ff"/>`,
		"fallback": "nodo:cloud-link",
	});
}

export default Component;
