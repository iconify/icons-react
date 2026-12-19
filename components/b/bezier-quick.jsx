import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kvjo8ebwp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kvjo8ebwp"/>`,
		"fallback": "qingicon:bezier-quick",
	});
}

export default Component;
