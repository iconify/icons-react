import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/foo5tqbdz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="foo5tqbdz"/>`,
		"fallback": "qingicon:folder-clock-corner",
	});
}

export default Component;
