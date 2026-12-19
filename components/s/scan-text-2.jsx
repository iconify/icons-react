import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i71cz_z7l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i71cz_z7l"/>`,
		"fallback": "qingicon:scan-text-2",
	});
}

export default Component;
