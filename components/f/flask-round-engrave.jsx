import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/g/gyaa5abee.css';
import '../../css/x/xz7e_sbnt.css';
import '../../css/g/g3u0o6b0i.css';
import '../../css/s/sdswpzb7r.css';
import '../../css/f/f6qq51jnz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="gyaa5abee wm-k"/><path class="wm-a xz7e_sbnt"/><path class="g3u0o6b0i wm-shadow"/><path class="sdswpzb7r wm-k"/><path class="f6qq51jnz wm-a"/></g>`,
		"fallback": "withicons:flask-round-engrave",
	});
}

export default Component;
