import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/te3mrtbqd.css';
import '../../css/h/hwdf0xbce.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="te3mrtbqd"/><path class="hwdf0xbce"/>`,
		"fallback": "selfhst:molcajete-light",
	});
}

export default Component;
