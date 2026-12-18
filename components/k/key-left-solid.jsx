import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zkomz20zo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zkomz20zo"/>`,
		"fallback": "pikaicons:key-left-solid",
	});
}

export default Component;
