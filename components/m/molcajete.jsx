import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fo0xidoqh.css';
import '../../css/w/w5j6-ob7f.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fo0xidoqh"/><path class="w5j6-ob7f"/>`,
		"fallback": "selfhst:molcajete",
	});
}

export default Component;
