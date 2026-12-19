import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l6665perm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l6665perm"/>`,
		"fallback": "qingicon:convert-data",
	});
}

export default Component;
