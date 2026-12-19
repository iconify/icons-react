import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/f/f4-bk3j1f.css';
import '../../css/x/x5uwl9uvn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="f4-bk3j1f"/><path class="x5uwl9uvn"/></g>`,
		"fallback": "fmicon:document-money-bulk",
	});
}

export default Component;
