import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k3emyvgtw.css';
import '../../css/q/qqr2shsqc.css';
import '../../css/k/k02_vp_gl.css';
import '../../css/r/r0edwabcj.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k3emyvgtw"/><path class="qqr2shsqc"/><path class="k02_vp_gl"/><path class="r0edwabcj"/>`,
		"fallback": "flag:ve-4x3",
	});
}

export default Component;
