import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b178aj2dq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b178aj2dq"/>`,
		"fallback": "qingicon:globe-stand-4",
	});
}

export default Component;
