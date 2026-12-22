import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/h/hbrb52j6n.css';
import '../../css/b/b40ru42as.css';
import '../../css/e/enmcwzb6j.css';
import '../../css/a/avgc0fb2n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="hbrb52j6n"/><path class="b40ru42as"/><path class="enmcwzb6j"/><path class="avgc0fb2n"/></g>`,
		"fallback": "matita:file-audio",
	});
}

export default Component;
