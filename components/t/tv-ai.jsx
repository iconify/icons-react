import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/f/f8clb2btp.css';
import '../../css/i/i_azl5b1h.css';
import '../../css/s/sx625f9ax.css';
import '../../css/f/fq6_n3b8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="f8clb2btp"/><path class="i_azl5b1h"/><path class="sx625f9ax"/><path class="fq6_n3b8y"/></g>`,
		"fallback": "biskit:tv-ai",
	});
}

export default Component;
