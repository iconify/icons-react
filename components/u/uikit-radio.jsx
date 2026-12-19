import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/ldzh11r5m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ldzh11r5m"/>`,
		"fallback": "qingicon:uikit-radio",
	});
}

export default Component;
