import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/to-5kdesz.css';
import '../../css/x/xbbltbbfa.css';
import '../../css/c/ca0dtgbba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="to-5kdesz"><path class="xbbltbbfa"/><path class="ca0dtgbba"/></g>`,
		"fallback": "biskit:folder-favorite",
	});
}

export default Component;
