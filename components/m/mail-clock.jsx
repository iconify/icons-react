import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bopw6rbqw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bopw6rbqw"/>`,
		"fallback": "qingicon:mail-clock",
	});
}

export default Component;
