import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-aluxb2e.css';
import '../../css/s/sh_cqgh8c.css';
import '../../css/q/qlb-gvbre.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="y-aluxb2e"/><path class="sh_cqgh8c"/><circle class="qlb-gvbre"/></g>`,
		"fallback": "nodo:user-camera",
	});
}

export default Component;
