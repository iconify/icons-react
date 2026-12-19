import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kag9-eldv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kag9-eldv"/>`,
		"fallback": "qingicon:circle-user-plus",
	});
}

export default Component;
