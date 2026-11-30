import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xru9srsmi.css';
import '../../css/n/n2wqrfbre.css';
import '../../css/y/y76705bdt.css';
import '../../css/g/g_wxucd1k.css';
import '../../css/r/rxp3dn14x.css';
import '../../css/o/odgjt5bkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xru9srsmi"/><path class="n2wqrfbre"/><path class="y76705bdt"/><path class="g_wxucd1k"/><path class="rxp3dn14x"/><path class="odgjt5bkq"/></g>`,
		"fallback": "kineticons:download-tray-duotone",
	});
}

export default Component;
