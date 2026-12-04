import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tk4z7ub6i.css';
import '../../css/p/pmcsz7wcc.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tk4z7ub6i"/><path class="pmcsz7wcc"/>`,
		"fallback": "selfhst:mstream",
	});
}

export default Component;
