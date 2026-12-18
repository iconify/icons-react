import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/j/j9oibyb_g.css';
import '../../css/p/p37xhb2ss.css';
import '../../css/y/yvpizobho.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="j9oibyb_g"/><path class="p37xhb2ss"/><path class="yvpizobho"/></g>`,
		"fallback": "biskit:inbox-new",
	});
}

export default Component;
