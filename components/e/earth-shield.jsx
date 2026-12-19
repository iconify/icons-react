import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gbr0-o_dg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gbr0-o_dg"/>`,
		"fallback": "qingicon:earth-shield",
	});
}

export default Component;
