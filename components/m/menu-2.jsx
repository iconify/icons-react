import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dv3s95bmm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dv3s95bmm"/>`,
		"fallback": "qingicon:menu-2",
	});
}

export default Component;
