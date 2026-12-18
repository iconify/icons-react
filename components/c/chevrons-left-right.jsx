import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n18lttbuz.css';
import '../../css/j/jrvuve-_c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n18lttbuz"/><path class="jrvuve-_c"/></g>`,
		"fallback": "kubai-line:chevrons-left-right",
	});
}

export default Component;
