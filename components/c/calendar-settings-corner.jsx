import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xm01b_bvy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xm01b_bvy"/>`,
		"fallback": "qingicon:calendar-settings-corner",
	});
}

export default Component;
