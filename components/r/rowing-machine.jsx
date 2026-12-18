import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/ll76k-wyk.css';
import '../../css/l/lsg13sb_o.css';
import '../../css/b/bieqx8ute.css';
import '../../css/p/pb0es9bwe.css';
import '../../css/n/nw3vkfbdu.css';
import '../../css/h/h9luhnbus.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ll76k-wyk"/><path class="lsg13sb_o"/><circle class="bieqx8ute"/><circle class="pb0es9bwe"/><path class="nw3vkfbdu"/><rect class="h9luhnbus"/></g>`,
		"fallback": "nodo:rowing-machine",
	});
}

export default Component;
