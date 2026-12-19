import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x-qe8ubul.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x-qe8ubul"/>`,
		"fallback": "qingicon:table-split-cells-horiz",
	});
}

export default Component;
