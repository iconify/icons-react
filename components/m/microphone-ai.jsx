import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e55loobuh.css';
import '../../css/p/p3dg9abrj.css';
import '../../css/u/uvbcjj8is.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e55loobuh"/><path class="p3dg9abrj"/><path class="uvbcjj8is"/><path class="rytnqh4-o"/></g>`,
		"fallback": "biskit:microphone-ai",
	});
}

export default Component;
