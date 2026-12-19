import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/afgvl0bdb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="afgvl0bdb"/>`,
		"fallback": "qingicon:album-arrow-down",
	});
}

export default Component;
