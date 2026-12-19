import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pg_kln5ns.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pg_kln5ns"/>`,
		"fallback": "qingicon:dns",
	});
}

export default Component;
