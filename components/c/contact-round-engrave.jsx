import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/tz8wsfqbh.css';
import '../../css/z/zu1v_n2ra.css';
import '../../css/t/t60ip0bmf.css';
import '../../css/m/mbcrzs1oh.css';
import '../../css/h/hbl7pjx8z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="tz8wsfqbh wm-k"/><path class="wm-a zu1v_n2ra"/><path class="t60ip0bmf wm-shadow"/><path class="mbcrzs1oh wm-k"/><path class="hbl7pjx8z wm-a"/></g>`,
		"fallback": "withicons:contact-round-engrave",
	});
}

export default Component;
