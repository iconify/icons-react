import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ab8r5xshp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ab8r5xshp"/>`,
		"fallback": "qingicon:table-merge-cells-horiz",
	});
}

export default Component;
