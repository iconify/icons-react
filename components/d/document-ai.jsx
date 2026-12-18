import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v0xjg2kzg.css';
import '../../css/n/n00y0ubog.css';
import '../../css/m/mjoobeb0v.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v0xjg2kzg"/><path class="n00y0ubog"/><path class="mjoobeb0v"/><path class="rytnqh4-o"/></g>`,
		"fallback": "biskit:document-ai",
	});
}

export default Component;
