import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s6qky21_y.css';
import '../../css/y/y4qw0vo7s.css';
import '../../css/u/ues6pirar.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s6qky21_y"/><path class="y4qw0vo7s"/><path class="ues6pirar"/>`,
		"fallback": "pikaicons:git-branch-duo-solid",
	});
}

export default Component;
