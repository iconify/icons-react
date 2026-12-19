import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gr2huw02v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gr2huw02v"/>`,
		"fallback": "qingicon:chevron-double-up-left",
	});
}

export default Component;
