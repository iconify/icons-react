import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t8j-teb_z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t8j-teb_z"/>`,
		"fallback": "qingicon:table-merge-content",
	});
}

export default Component;
