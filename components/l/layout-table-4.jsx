import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eg-d89b0d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eg-d89b0d"/>`,
		"fallback": "qingicon:layout-table-4",
	});
}

export default Component;
