import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r_4ksmoiv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r_4ksmoiv"/>`,
		"fallback": "qingicon:dashboard-5",
	});
}

export default Component;
