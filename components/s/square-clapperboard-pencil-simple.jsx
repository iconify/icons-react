import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l11g_sbxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l11g_sbxp"/>`,
		"fallback": "qingicon:square-clapperboard-pencil-simple",
	});
}

export default Component;
