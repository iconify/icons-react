import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xpn7_3bot.css';
import '../../css/h/h_8ocusat.css';
import '../../css/s/saee3heis.css';
import '../../css/i/izlowrb2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xpn7_3bot"/><path class="h_8ocusat"/><path class="saee3heis"/><path class="izlowrb2j"/></g>`,
		"fallback": "kubai-line:thermometer-sun",
	});
}

export default Component;
