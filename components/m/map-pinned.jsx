import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/txljtacuq.css';
import '../../css/q/qtynxbc9l.css';
import '../../css/f/f07y77btf.css';
import '../../css/p/pf6-q1biu.css';
import '../../css/v/vixy3ab3u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="txljtacuq"/><path class="qtynxbc9l"/><path class="f07y77btf"/><path class="pf6-q1biu"/><path class="vixy3ab3u"/></g>`,
		"fallback": "matita:map-pinned",
	});
}

export default Component;
