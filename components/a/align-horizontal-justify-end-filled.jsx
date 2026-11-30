import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rp5wolgug.css';
import '../../css/b/b2s1_ti_v.css';
import '../../css/w/w36pmgwrw.css';
import '../../css/c/c_agx3bzl.css';
import '../../css/v/vcujh5byb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rp5wolgug"/><path class="b2s1_ti_v"/><path class="w36pmgwrw"/><path class="c_agx3bzl"/><path class="vcujh5byb"/></g>`,
		"fallback": "kineticons:align-horizontal-justify-end-filled",
	});
}

export default Component;
