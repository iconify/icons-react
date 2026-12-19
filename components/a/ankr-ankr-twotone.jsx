import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/j/jqoq30byq.css';
import '../../css/p/pu_3l5pjw.css';
import '../../css/h/hxovmhbeu.css';
import '../../css/c/ciwkdcbpl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="jqoq30byq"/><path class="pu_3l5pjw"/><path class="hxovmhbeu"/><path class="ciwkdcbpl"/></g>`,
		"fallback": "fmicon:ankr-ankr-twotone",
	});
}

export default Component;
