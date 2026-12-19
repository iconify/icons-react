import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lc487t8-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lc487t8-t"/>`,
		"fallback": "qingicon:forbid-2",
	});
}

export default Component;
