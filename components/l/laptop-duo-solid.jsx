import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kv6i54epm.css';
import '../../css/o/o0qkxstkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kv6i54epm"/><path class="o0qkxstkz"/>`,
		"fallback": "pikaicons:laptop-duo-solid",
	});
}

export default Component;
