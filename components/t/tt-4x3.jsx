import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/ddy16q74c.css';
import '../../css/q/q-b8lfbcq.css';
import '../../css/x/x2_ep4-qc.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ddy16q74c"/><path class="q-b8lfbcq"/><path class="x2_ep4-qc"/>`,
		"fallback": "flag:tt-4x3",
	});
}

export default Component;
