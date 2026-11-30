import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/ck-y_tbjx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ck-y_tbjx"/>`,
		"fallback": "kineticons:appium-logo",
	});
}

export default Component;
