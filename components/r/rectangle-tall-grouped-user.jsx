import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y5bu_8wwr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y5bu_8wwr"/>`,
		"fallback": "qingicon:rectangle-tall-grouped-user",
	});
}

export default Component;
