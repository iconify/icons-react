import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y5vgbcb_s.css';
import '../../css/x/xj8ctmbnw.css';
import '../../css/m/mav5s0-rh.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y5vgbcb_s"/><path class="xj8ctmbnw"/><path class="mav5s0-rh"/>`,
		"fallback": "flag:ru-4x3",
	});
}

export default Component;
