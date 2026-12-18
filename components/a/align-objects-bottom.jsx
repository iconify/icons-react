import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t5yz3sbnc.css';
import '../../css/z/ze54v8n-f.css';
import '../../css/r/rs-zrjboj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t5yz3sbnc"/><path class="ze54v8n-f"/><path class="rs-zrjboj"/></g>`,
		"fallback": "biskit:align-objects-bottom",
	});
}

export default Component;
