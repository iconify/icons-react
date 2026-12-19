import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lc1syzbqf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lc1syzbqf"/>`,
		"fallback": "qingicon:paper",
	});
}

export default Component;
