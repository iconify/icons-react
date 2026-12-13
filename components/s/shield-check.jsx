import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kwsscpb6n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kwsscpb6n"/>`,
		"fallback": "meteor-icons:shield-check",
	});
}

export default Component;
