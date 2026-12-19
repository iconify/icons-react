import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mvy2mlblk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mvy2mlblk"/>`,
		"fallback": "qingicon:meteor-2",
	});
}

export default Component;
