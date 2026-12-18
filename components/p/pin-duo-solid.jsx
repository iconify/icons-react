import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rl7wn-_jw.css';
import '../../css/d/d_rshxbra.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rl7wn-_jw"/><path class="d_rshxbra"/>`,
		"fallback": "pikaicons:pin-duo-solid",
	});
}

export default Component;
