import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/q-29elbhe.css';
import '../../css/z/zuk9fr36c.css';
import '../../css/e/eer90nb-s.css';
import '../../css/f/fufcgfblt.css';
import '../../css/f/fq76m7epm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="q-29elbhe wm-shadow"/><path class="wm-shadow zuk9fr36c"/><path class="eer90nb-s"/><path class="fufcgfblt"/><path class="fq76m7epm"/></g>`,
		"fallback": "withicons-brutal:chart-donut",
	});
}

export default Component;
