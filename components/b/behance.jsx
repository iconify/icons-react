import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/od57ekkrh.css';
import '../../css/m/mdtq_4bpn.css';
import '../../css/x/xvj84odry.css';
import '../../css/d/dc2tisyra.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="od57ekkrh"/><path class="mdtq_4bpn"/><path class="xvj84odry"/><path class="dc2tisyra"/></g>`,
		"fallback": "iconaut:behance",
	});
}

export default Component;
