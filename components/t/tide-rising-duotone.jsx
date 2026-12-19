import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vx9ohv2pl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="primary vx9ohv2pl"/>`,
		"fallback": "iconaut:tide-rising-duotone",
	});
}

export default Component;
