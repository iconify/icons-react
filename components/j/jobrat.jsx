import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vnq-xj-pn.css';
import '../../css/d/d7ktt6bfn.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<rect class="vnq-xj-pn"/><path class="d7ktt6bfn"/>`,
		"fallback": "selfhst:jobrat",
	});
}

export default Component;
