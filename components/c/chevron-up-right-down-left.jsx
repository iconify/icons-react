import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zkg8-ntqt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zkg8-ntqt"/>`,
		"fallback": "qingicon:chevron-up-right-down-left",
	});
}

export default Component;
