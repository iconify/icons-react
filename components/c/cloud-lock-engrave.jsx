import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/c6__uq4_p.css';
import '../../css/s/s5ds_p0qu.css';
import '../../css/u/uz94kybyo.css';
import '../../css/x/xv2ubnbql.css';
import '../../css/g/gnddulbum.css';
import '../../css/y/yz8id7znw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="c6__uq4_p wm-k"/><path class="s5ds_p0qu wm-s"/><path class="uz94kybyo wm-shadow"/><path class="wm-k xv2ubnbql"/><path class="gnddulbum wm-a"/><path class="wm-s yz8id7znw"/></g>`,
		"fallback": "withicons:cloud-lock-engrave",
	});
}

export default Component;
