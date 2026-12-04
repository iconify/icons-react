import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pnp7p-ftn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pnp7p-ftn"/>`,
		"fallback": "cbi:filaman",
	});
}

export default Component;
