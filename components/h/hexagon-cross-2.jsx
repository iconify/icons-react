import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tg_io89_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tg_io89_g"/>`,
		"fallback": "qingicon:hexagon-cross-2",
	});
}

export default Component;
