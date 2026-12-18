import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x0hqe5b9q.css';
import '../../css/d/d8c9weblv.css';
import '../../css/e/e3kqj2kge.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x0hqe5b9q"/><path class="d8c9weblv"/><path class="e3kqj2kge"/>`,
		"fallback": "pikaicons:home-alt-duo-stroke",
	});
}

export default Component;
