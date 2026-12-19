import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a_qbxc3ry.css';
import '../../css/o/o7wnpuv0e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="a_qbxc3ry"/><path class="o7wnpuv0e"/></g>`,
		"fallback": "siunta:order-list",
	});
}

export default Component;
