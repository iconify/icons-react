import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xd_cw2bgm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xd_cw2bgm"/>`,
		"fallback": "qingicon:moon-waning-quarter",
	});
}

export default Component;
