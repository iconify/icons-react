import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bvw1a-bho.css';
import '../../css/p/p3dg9abrj.css';
import '../../css/d/d3kvunb7p.css';
import '../../css/j/jycn_fbwy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bvw1a-bho"/><path class="p3dg9abrj"/><path class="d3kvunb7p"/><path class="jycn_fbwy"/></g>`,
		"fallback": "fmicon:microphone",
	});
}

export default Component;
