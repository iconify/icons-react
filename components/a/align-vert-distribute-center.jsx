import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pzk9njbpz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pzk9njbpz"/>`,
		"fallback": "qingicon:align-vert-distribute-center",
	});
}

export default Component;
