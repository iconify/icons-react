import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zmbpf0bgs.css';
import '../../css/z/z3w-7o2kp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zmbpf0bgs"/><path class="z3w-7o2kp"/>`,
		"fallback": "pikaicons:clipboard-check-contrast",
	});
}

export default Component;
