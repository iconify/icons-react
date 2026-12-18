import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l608c-brj.css';
import '../../css/w/wjzc_8bav.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l608c-brj"/><path class="wjzc_8bav"/>`,
		"fallback": "pikaicons:clock-duo-solid",
	});
}

export default Component;
