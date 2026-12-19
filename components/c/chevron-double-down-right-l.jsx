import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jmja06xpw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jmja06xpw"/>`,
		"fallback": "qingicon:chevron-double-down-right-l",
	});
}

export default Component;
