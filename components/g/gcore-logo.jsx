import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aw3ih3bkc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aw3ih3bkc"/>`,
		"fallback": "kineticons:gcore-logo",
	});
}

export default Component;
