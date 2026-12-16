import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/kgmxn3uxs.css';
import '../../css/v/vove4jqjf.css';
import '../../css/s/sbds9jbbl.css';
import '../../css/c/cdkaico6g.css';
import '../../css/s/s3rf7pb2p.css';
import '../../css/n/n_h7wjo6c.css';
import '../../css/a/a3ze37fox.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="kgmxn3uxs wm-k"/><path class="vove4jqjf wm-a"/><path class="sbds9jbbl wm-s"/><path class="cdkaico6g wm-shadow"/><path class="s3rf7pb2p wm-k"/><path class="n_h7wjo6c wm-a"/><path class="a3ze37fox wm-s"/></g>`,
		"fallback": "withicons:door-lock-engrave",
	});
}

export default Component;
