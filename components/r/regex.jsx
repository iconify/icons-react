import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/f60ltnb_r.css';
import '../../css/i/issmv1fyi.css';
import '../../css/r/rdr0jqgvt.css';
import '../../css/o/o9yrpeojw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="f60ltnb_r"/><path class="issmv1fyi"/><path class="rdr0jqgvt"/><path class="o9yrpeojw"/></g>`,
		"fallback": "matita:regex",
	});
}

export default Component;
