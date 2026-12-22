import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/eh-7p3skq.css';
import '../../css/q/qggctbcow.css';
import '../../css/n/n_4oesbbr.css';
import '../../css/a/ajfkgab6x.css';
import '../../css/r/r-upnebdn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="eh-7p3skq"/><path class="qggctbcow"/><path class="n_4oesbbr"/><path class="ajfkgab6x"/><path class="r-upnebdn"/></g>`,
		"fallback": "matita:scan",
	});
}

export default Component;
