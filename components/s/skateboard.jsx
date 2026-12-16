import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/qqcm1o9ya.css';
import '../../css/n/nxlv8jbrh.css';
import '../../css/x/x2azwh2nd.css';
import '../../css/h/h17e1fbyd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="qqcm1o9ya wm-shadow"/><path class="nxlv8jbrh wm-shadow"/><path class="x2azwh2nd"/><path class="h17e1fbyd"/></g>`,
		"fallback": "withicons-brutal:skateboard",
	});
}

export default Component;
