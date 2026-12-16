import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/r5a71fbnd.css';
import '../../css/f/flf5zqbrj.css';
import '../../css/w/wwvdl-h_f.css';
import '../../css/h/h-xt0z5nn.css';
import '../../css/g/gbxhy2htb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="r5a71fbnd wm-k"/><path class="flf5zqbrj wm-shadow"/><path class="wm-k wwvdl-h_f"/><path class="h-xt0z5nn wm-a"/><path class="gbxhy2htb wm-s"/></g>`,
		"fallback": "withicons:watermelon-engrave",
	});
}

export default Component;
