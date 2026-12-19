import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l76fl9b3a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l76fl9b3a"/>`,
		"fallback": "qingicon:rectangle-terminal",
	});
}

export default Component;
