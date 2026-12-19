import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lfmc6-bst.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lfmc6-bst"/>`,
		"fallback": "qingicon:battery-2-lightning",
	});
}

export default Component;
