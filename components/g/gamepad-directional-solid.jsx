import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xbr0l73ox.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xbr0l73ox"/>`,
		"fallback": "iconaut:gamepad-directional-solid",
	});
}

export default Component;
