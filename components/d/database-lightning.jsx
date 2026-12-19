import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bm93t4a5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bm93t4a5r"/>`,
		"fallback": "qingicon:database-lightning",
	});
}

export default Component;
