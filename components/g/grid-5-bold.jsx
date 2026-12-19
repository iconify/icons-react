import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bm4qiub5a.css';
import '../../css/i/i83d8acia.css';
import '../../css/k/kv-qjcavn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bm4qiub5a"/><path class="i83d8acia"/><path class="kv-qjcavn"/></g>`,
		"fallback": "fmicon:grid-5-bold",
	});
}

export default Component;
