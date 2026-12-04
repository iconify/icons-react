import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w4t6kpb7k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w4t6kpb7k"/>`,
		"fallback": "cbi:elegoo-centauri-2-combo",
	});
}

export default Component;
