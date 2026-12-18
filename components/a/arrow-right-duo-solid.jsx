import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c7he-vw5g.css';
import '../../css/j/j09l09cyl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c7he-vw5g"/><path class="j09l09cyl"/>`,
		"fallback": "pikaicons:arrow-right-duo-solid",
	});
}

export default Component;
