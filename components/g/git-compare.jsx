import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/l/lprb4i1xr.css';
import '../../css/z/z_ttv8ldt.css';
import '../../css/l/lxsb7t2ga.css';
import '../../css/k/kvwwn7bqq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="lprb4i1xr"/><path class="z_ttv8ldt"/><path class="lxsb7t2ga"/><path class="kvwwn7bqq"/></g>`,
		"fallback": "matita:git-compare",
	});
}

export default Component;
