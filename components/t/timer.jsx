import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t8xrwirje.css';
import '../../css/x/xdqsr9hso.css';
import '../../css/s/smjqdq9dc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t8xrwirje"/><path class="xdqsr9hso"/><path class="smjqdq9dc"/></g>`,
		"fallback": "kubai-line:timer",
	});
}

export default Component;
