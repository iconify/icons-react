import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fgp9ndbit.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fgp9ndbit"/>`,
		"fallback": "qingicon:cancel-s",
	});
}

export default Component;
