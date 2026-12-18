import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-bt722wu.css';
import '../../css/m/mgw4dob_b.css';
import '../../css/a/adji7pbdk.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y-bt722wu"/><path class="mgw4dob_b"/><path class="adji7pbdk"/><path class="rytnqh4-o"/></g>`,
		"fallback": "biskit:video-ai",
	});
}

export default Component;
