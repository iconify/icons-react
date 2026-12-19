import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sew47rk5d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sew47rk5d"/>`,
		"fallback": "qingicon:git-branch-plus",
	});
}

export default Component;
