import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/ju7wpsb0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ju7wpsb0o"/>`,
		"fallback": "fmicon:setting-3-bold",
	});
}

export default Component;
