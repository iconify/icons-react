import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/p/pba3yvbri.css';
import '../../css/p/pq0a9ibqn.css';
import '../../css/i/ixc3re9iw.css';
import '../../css/q/qkwwjqbou.css';
import '../../css/v/vofee2bdi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="pba3yvbri"/><path class="pq0a9ibqn"/></g><path class="ixc3re9iw"/><path class="qkwwjqbou"/><path class="vofee2bdi"/></g>`,
		"fallback": "fmicon:cloud-notif-duotone",
	});
}

export default Component;
