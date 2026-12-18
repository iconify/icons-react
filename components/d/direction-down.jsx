import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p--z_ib9r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p--z_ib9r"/>`,
		"fallback": "biskit:direction-down",
	});
}

export default Component;
