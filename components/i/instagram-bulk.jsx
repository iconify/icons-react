import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/f/f1hwuwhil.css';
import '../../css/z/z1enbdcfo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="f1hwuwhil"/><path class="z1enbdcfo"/></g>`,
		"fallback": "fmicon:instagram-bulk",
	});
}

export default Component;
