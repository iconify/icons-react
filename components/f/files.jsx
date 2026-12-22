import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/cy7a3-bsk.css';
import '../../css/f/f44m6_e6r.css';
import '../../css/z/zb42obzuz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="cy7a3-bsk"/><path class="f44m6_e6r"/><path class="zb42obzuz"/></g>`,
		"fallback": "matita:files",
	});
}

export default Component;
