import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/sv68v7fox.css';
import '../../css/h/hzf7unbsx.css';
import '../../css/o/obz6sw_dq.css';
import '../../css/j/jsz_1gutd.css';
import '../../css/w/wgviobw3s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="sv68v7fox wm-k"/><path class="hzf7unbsx wm-a"/><path class="obz6sw_dq wm-shadow"/><path class="jsz_1gutd wm-k"/><path class="wgviobw3s wm-a"/></g>`,
		"fallback": "withicons:person-cycling-engrave",
	});
}

export default Component;
