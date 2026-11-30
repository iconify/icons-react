import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t6268hb_m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t6268hb_m"/>`,
		"fallback": "kineticons:temporal-logo",
	});
}

export default Component;
