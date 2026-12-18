import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/upk2oebkn.css';
import '../../css/p/p4rrelqio.css';
import '../../css/j/jq-_o5jyy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="upk2oebkn"/><rect class="p4rrelqio"/><path class="jq-_o5jyy"/><line x1="7" x2="17" y1="12" y2="12"/></g>`,
		"fallback": "nodo:fuse",
	});
}

export default Component;
