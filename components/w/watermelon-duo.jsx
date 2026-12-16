import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uafvnwb2p.css';
import '../../css/g/gbxhy2htb.css';
import '../../css/w/wwvdl-h_f.css';
import '../../css/h/h-xt0z5nn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="uafvnwb2p"/><path class="gbxhy2htb wm-s"/><path class="wwvdl-h_f"/><path class="h-xt0z5nn wm-a"/></g>`,
		"fallback": "withicons:watermelon-duo",
	});
}

export default Component;
