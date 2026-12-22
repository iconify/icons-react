import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/yuta78bfx.css';
import '../../css/k/k8mea6-db.css';
import '../../css/i/ibjaj4lsp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="yuta78bfx"/><path class="k8mea6-db"/><path class="ibjaj4lsp"/></g>`,
		"fallback": "matita:move-up",
	});
}

export default Component;
