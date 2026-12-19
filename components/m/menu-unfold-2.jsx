import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hnzh6cbnk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hnzh6cbnk"/>`,
		"fallback": "qingicon:menu-unfold-2",
	});
}

export default Component;
