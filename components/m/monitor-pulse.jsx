import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r9aup2kgd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r9aup2kgd"/>`,
		"fallback": "qingicon:monitor-pulse",
	});
}

export default Component;
