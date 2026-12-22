import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qv6-j3j1r.css';
import '../../css/o/osu6dbc2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="qv6-j3j1r"/><path class="osu6dbc2j"/></g>`,
		"fallback": "matita:file-heart",
	});
}

export default Component;
