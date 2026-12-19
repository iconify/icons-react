import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/libo0ib0a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="libo0ib0a"/>`,
		"fallback": "fmicon:shield-broken",
	});
}

export default Component;
