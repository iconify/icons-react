import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jsjk4qb8f.css';
import '../../css/b/b1x49zbdg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jsjk4qb8f"/><path class="b1x49zbdg"/>`,
		"fallback": "pikaicons:user",
	});
}

export default Component;
