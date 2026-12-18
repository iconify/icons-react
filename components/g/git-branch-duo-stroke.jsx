import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x8ilz6bdy.css';
import '../../css/d/d6-wtrbnx.css';
import '../../css/z/z0hx5g0ms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x8ilz6bdy"/><path class="d6-wtrbnx"/><path class="z0hx5g0ms"/>`,
		"fallback": "pikaicons:git-branch-duo-stroke",
	});
}

export default Component;
