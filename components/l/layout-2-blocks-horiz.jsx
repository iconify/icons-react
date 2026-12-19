import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b0a_hv-nm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b0a_hv-nm"/>`,
		"fallback": "qingicon:layout-2-blocks-horiz",
	});
}

export default Component;
