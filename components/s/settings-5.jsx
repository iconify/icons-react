import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vpkt5mkfj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vpkt5mkfj"/>`,
		"fallback": "qingicon:settings-5",
	});
}

export default Component;
