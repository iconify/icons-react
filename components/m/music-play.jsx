import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sykxx2b-m.css';
import '../../css/a/a32wy_vmv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sykxx2b-m"/><path class="a32wy_vmv"/></g>`,
		"fallback": "fmicon:music-play",
	});
}

export default Component;
