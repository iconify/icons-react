import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hju923b2a.css';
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
		"content": `<path class="hju923b2a secondary"/><g class="dt0cm9dhy primary"><path class="od57ekkrh"/><path class="mdtq_4bpn"/><path class="xvj84odry"/><path class="dc2tisyra"/></g>`,
		"fallback": "iconaut:behance-duo",
	});
}

export default Component;
