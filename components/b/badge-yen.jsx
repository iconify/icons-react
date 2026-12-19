import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nryt4gv9m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nryt4gv9m"/>`,
		"fallback": "qingicon:badge-yen",
	});
}

export default Component;
