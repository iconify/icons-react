import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z_8dsccro.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z_8dsccro"/>`,
		"fallback": "fmicon:simcard-3-bold",
	});
}

export default Component;
