import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fzyl6mbkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fzyl6mbkz"/>`,
		"fallback": "qingicon:git-commit-horiz",
	});
}

export default Component;
