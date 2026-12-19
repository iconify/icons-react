import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xqxam_10t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xqxam_10t"/>`,
		"fallback": "qingicon:translate-2",
	});
}

export default Component;
