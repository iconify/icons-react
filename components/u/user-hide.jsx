import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eefm6ab2y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eefm6ab2y"/>`,
		"fallback": "qingicon:user-hide",
	});
}

export default Component;
