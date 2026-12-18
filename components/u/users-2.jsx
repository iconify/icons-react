import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/y/y-9e42blc.css';
import '../../css/n/n6haigbqu.css';
import '../../css/l/lsubomvpn.css';
import '../../css/m/m2d5sj83k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="y-9e42blc"/><path class="n6haigbqu"/><path class="lsubomvpn"/><path class="m2d5sj83k"/></g>`,
		"fallback": "biskit:users-2",
	});
}

export default Component;
