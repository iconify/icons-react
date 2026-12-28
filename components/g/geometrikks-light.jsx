import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vd1efk99o.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vd1efk99o"/>`,
		"fallback": "selfhst:geometrikks-light",
	});
}

export default Component;
