import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m__e2gtdc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m__e2gtdc"/>`,
		"fallback": "qingicon:paste",
	});
}

export default Component;
