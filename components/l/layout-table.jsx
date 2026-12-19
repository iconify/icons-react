import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vinp_2b3i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vinp_2b3i"/>`,
		"fallback": "qingicon:layout-table",
	});
}

export default Component;
