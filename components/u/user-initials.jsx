import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/r/rfnaenbaa.css';
import '../../css/z/zab_bhe6i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><path class="rfnaenbaa"/><line x1="7.25" x2="10.25" y1="13.25" y2="13.25"/><path class="zab_bhe6i"/></g>`,
		"fallback": "nodo:user-initials",
	});
}

export default Component;
