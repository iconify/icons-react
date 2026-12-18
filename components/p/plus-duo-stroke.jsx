import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r9o5lqgpd.css';
import '../../css/u/u2_jvcbjo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r9o5lqgpd"/><path class="u2_jvcbjo"/>`,
		"fallback": "pikaicons:plus-duo-stroke",
	});
}

export default Component;
