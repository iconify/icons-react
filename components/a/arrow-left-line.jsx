import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n_fgz7_gk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n_fgz7_gk"/>`,
		"fallback": "qingicon:arrow-left-line",
	});
}

export default Component;
