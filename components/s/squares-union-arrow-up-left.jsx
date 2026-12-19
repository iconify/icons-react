import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k79feob9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k79feob9g"/>`,
		"fallback": "qingicon:squares-union-arrow-up-left",
	});
}

export default Component;
