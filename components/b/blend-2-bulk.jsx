import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f-5vkib5x.css';
import '../../css/q/qui1j3b2r.css';
import '../../css/p/p-j3plbxq.css';
import '../../css/d/d7684284k.css';
import '../../css/s/sufaa0ipe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f-5vkib5x"/><path class="qui1j3b2r"/><path class="p-j3plbxq"/><path class="d7684284k"/><path class="sufaa0ipe"/></g>`,
		"fallback": "fmicon:blend-2-bulk",
	});
}

export default Component;
