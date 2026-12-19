import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lj0yk2q5n.css';
import '../../css/u/u9k3lw09c.css';
import '../../css/a/axu0v0_gj.css';
import '../../css/o/o8eeyqgyw.css';
import '../../css/d/d9ozq8c3t.css';
import '../../css/a/a51gvnbhl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lj0yk2q5n"/><path class="u9k3lw09c"/><path class="axu0v0_gj"/><path class="o8eeyqgyw"/><path class="d9ozq8c3t"/><path class="a51gvnbhl"/></g>`,
		"fallback": "fmicon:maximize-circle",
	});
}

export default Component;
