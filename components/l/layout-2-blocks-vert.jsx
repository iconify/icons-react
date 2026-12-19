import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o68b90gwh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o68b90gwh"/>`,
		"fallback": "qingicon:layout-2-blocks-vert",
	});
}

export default Component;
