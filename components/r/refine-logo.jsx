import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bs8fntewe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bs8fntewe"/>`,
		"fallback": "kineticons:refine-logo",
	});
}

export default Component;
