import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/ljt59bczt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ljt59bczt"/>`,
		"fallback": "qingicon:pencil-sparkles",
	});
}

export default Component;
