import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oqvr5gbhb.css';
import '../../css/a/aspm-o-ep.css';
import '../../css/b/b98c0bw0r.css';
import '../../css/v/v8a_hesvm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="oqvr5gbhb"/><path class="aspm-o-ep"/><path class="b98c0bw0r"/><path class="v8a_hesvm"/></g>`,
		"fallback": "kubai-line:memory-stick",
	});
}

export default Component;
