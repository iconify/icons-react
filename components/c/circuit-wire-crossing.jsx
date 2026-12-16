import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t0wmro0lk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t0wmro0lk"/>`,
		"fallback": "tabler:circuit-wire-crossing",
	});
}

export default Component;
