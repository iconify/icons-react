import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/g/gogcddccr.css';
import '../../css/a/axiqzebhw.css';
import '../../css/c/cl3s62brh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="gogcddccr"/><path class="axiqzebhw"/><path class="cl3s62brh"/></g>`,
		"fallback": "biskit:pin-point",
	});
}

export default Component;
