import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/o/o2h3yn8gr.css';
import '../../css/k/kzyu_oklv.css';
import '../../css/j/jywbhhbfc.css';
import '../../css/f/fd3c50b6m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="o2h3yn8gr"/><path class="kzyu_oklv"/><path class="jywbhhbfc"/><path class="fd3c50b6m"/></g>`,
		"fallback": "biskit:inbox-incoming",
	});
}

export default Component;
