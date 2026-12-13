import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/ti_9i7bjn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="primary ti_9i7bjn"/>`,
		"fallback": "iconaut:xbox-duotone",
	});
}

export default Component;
