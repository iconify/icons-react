import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c0rhroi6o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c0rhroi6o"/>`,
		"fallback": "qingicon:circle-image-pencil-simple",
	});
}

export default Component;
