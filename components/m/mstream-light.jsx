import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vif3adl3g.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vif3adl3g"/>`,
		"fallback": "selfhst:mstream-light",
	});
}

export default Component;
