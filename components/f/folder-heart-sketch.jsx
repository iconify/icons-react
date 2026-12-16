import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/v/vs4kybcho.css';
import '../../css/q/qbncdtbra.css';
import '../../css/v/v0mct0bdy.css';
import '../../css/q/qiulozb1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="vs4kybcho"/><path class="qbncdtbra wm-a"/><path class="v0mct0bdy wm-k"/><path class="qiulozb1q wm-a"/></g>`,
		"fallback": "withicons:folder-heart-sketch",
	});
}

export default Component;
