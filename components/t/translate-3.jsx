import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p2nos4bzk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p2nos4bzk"/>`,
		"fallback": "qingicon:translate-3",
	});
}

export default Component;
