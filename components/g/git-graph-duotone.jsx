import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/h/hwf573-1v.css';
import '../../css/a/a27p0i-fr.css';
import '../../css/w/w_euwac7d.css';
import '../../css/h/h2-2dgnfu.css';
import '../../css/s/s5eb9p0ha.css';
import '../../css/n/n4lk63bsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="hwf573-1v"/><path class="a27p0i-fr"/><path class="w_euwac7d"/><path class="h2-2dgnfu"/><path class="s5eb9p0ha"/><path class="n4lk63bsz"/></g>`,
		"fallback": "kineticons:git-graph-duotone",
	});
}

export default Component;
