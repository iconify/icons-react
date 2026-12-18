import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/ks63ck0fz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ks63ck0fz"/>`,
		"fallback": "pikaicons:github-solid",
	});
}

export default Component;
