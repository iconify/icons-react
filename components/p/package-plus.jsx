import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vbw8-sb1q.css';
import '../../css/w/watzbkd7f.css';
import '../../css/b/bkcsbbcix.css';
import '../../css/o/oqw6esbcc.css';
import '../../css/m/m7bejhkom.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="vbw8-sb1q"/><path class="watzbkd7f"/><path class="bkcsbbcix"/><path class="oqw6esbcc"/><path class="m7bejhkom"/></g>`,
		"fallback": "matita:package-plus",
	});
}

export default Component;
