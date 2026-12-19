import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/xr8j3bbdj.css';
import '../../css/v/vcha1xu_d.css';
import '../../css/v/vshw7tabq.css';
import '../../css/v/vmfg2vuuz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="xr8j3bbdj"/><path class="vcha1xu_d"/><path class="vshw7tabq"/><path class="vmfg2vuuz"/></g>`,
		"fallback": "fmicon:google-drive",
	});
}

export default Component;
