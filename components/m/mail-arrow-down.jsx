import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zvd25u2ea.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zvd25u2ea"/>`,
		"fallback": "qingicon:mail-arrow-down",
	});
}

export default Component;
