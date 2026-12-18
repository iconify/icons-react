import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xik_ni-9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xik_ni-9n"/>`,
		"fallback": "biskit:cursor",
	});
}

export default Component;
