import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/b892fzv3j.css';
import '../../css/v/vvgst5hzm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="b892fzv3j"/><path class="vvgst5hzm"/></g>`,
		"fallback": "matita:folder-heart",
	});
}

export default Component;
