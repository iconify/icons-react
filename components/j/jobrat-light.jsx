import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xr2_4mb8m.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xr2_4mb8m"/>`,
		"fallback": "selfhst:jobrat-light",
	});
}

export default Component;
