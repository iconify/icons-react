import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v0l3dtv6l.css';
import '../../css/p/pp5o6qbnb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="v0l3dtv6l"/><path class="pp5o6qbnb"/></g>`,
		"fallback": "kubai-line:arrow-big-down-dash",
	});
}

export default Component;
