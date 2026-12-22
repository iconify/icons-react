import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/kkikcjlfq.css';
import '../../css/j/jtob9bb8w.css';
import '../../css/h/hqs0tacdg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="kkikcjlfq"/><path class="jtob9bb8w"/><path class="hqs0tacdg"/></g>`,
		"fallback": "matita:folder-down",
	});
}

export default Component;
