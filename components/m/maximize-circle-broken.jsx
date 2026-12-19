import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lj0yk2q5n.css';
import '../../css/u/u9k3lw09c.css';
import '../../css/a/axu0v0_gj.css';
import '../../css/o/o8eeyqgyw.css';
import '../../css/h/hj31x6cuq.css';
import '../../css/m/mxwcslt1k.css';
import '../../css/a/a51gvnbhl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lj0yk2q5n"/><path class="u9k3lw09c"/><path class="axu0v0_gj"/><path class="o8eeyqgyw"/><path class="hj31x6cuq"/><path class="mxwcslt1k"/><path class="a51gvnbhl"/></g>`,
		"fallback": "fmicon:maximize-circle-broken",
	});
}

export default Component;
