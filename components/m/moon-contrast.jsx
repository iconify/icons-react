import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kxr3l6btr.css';
import '../../css/q/qxnx1pbuj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kxr3l6btr"/><path class="qxnx1pbuj"/>`,
		"fallback": "pikaicons:moon-contrast",
	});
}

export default Component;
