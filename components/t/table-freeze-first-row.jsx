import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yhu9ory2e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yhu9ory2e"/>`,
		"fallback": "qingicon:table-freeze-first-row",
	});
}

export default Component;
