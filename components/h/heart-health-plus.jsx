import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o_sec_b6k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o_sec_b6k"/>`,
		"fallback": "qingicon:heart-health-plus",
	});
}

export default Component;
