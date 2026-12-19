import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a2gnoub0c.css';
import '../../css/z/zv7zpcb5p.css';
import '../../css/s/swhxccbhb.css';
import '../../css/y/ymjshcbgx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a2gnoub0c"/><path class="zv7zpcb5p"/><path class="swhxccbhb"/><path class="ymjshcbgx"/></g>`,
		"fallback": "fmicon:code-2-broken",
	});
}

export default Component;
