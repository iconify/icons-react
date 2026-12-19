import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sx2v0q2iu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sx2v0q2iu"/>`,
		"fallback": "qingicon:4-circles-tree",
	});
}

export default Component;
