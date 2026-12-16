import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/ozqqbpbqj.css';
import '../../css/x/xcy2d3byr.css';
import '../../css/j/jb5adq2ss.css';
import '../../css/t/ta_tpwh6k.css';
import '../../css/f/fqjd0pbxm.css';
import '../../css/l/l6ju18bmb.css';
import '../../css/q/q1xvjeb_s.css';
import '../../css/g/ghj0oobjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ozqqbpbqj wm-k"/><path class="wm-a xcy2d3byr"/><path class="jb5adq2ss wm-s"/><path class="ta_tpwh6k wm-shadow"/><path class="fqjd0pbxm wm-k"/><path class="l6ju18bmb wm-a"/><path class="q1xvjeb_s wm-s"/><path class="ghj0oobjh wm-s"/></g>`,
		"fallback": "withicons:monitor-speaker-engrave",
	});
}

export default Component;
