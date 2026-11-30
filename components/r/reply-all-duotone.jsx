import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o7oywcber.css';
import '../../css/s/splxb7brz.css';
import '../../css/y/ylxtnebim.css';
import '../../css/v/vmdhbfbmn.css';
import '../../css/m/meszdv7-p.css';
import '../../css/g/gpp3xbbef.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="o7oywcber"/><path class="splxb7brz"/><path class="ylxtnebim"/><path class="vmdhbfbmn"/><path class="meszdv7-p"/><path class="gpp3xbbef"/></g>`,
		"fallback": "kineticons:reply-all-duotone",
	});
}

export default Component;
