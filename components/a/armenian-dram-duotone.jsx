import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bfn_0deaa.css';
import '../../css/g/gd4357bcy.css';
import '../../css/q/q5p94igag.css';
import '../../css/b/bmn9vp2-c.css';
import '../../css/a/avtnszbbp.css';
import '../../css/z/z9fdvtbdu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bfn_0deaa"/><path class="gd4357bcy"/><path class="q5p94igag"/><path class="bmn9vp2-c"/><path class="avtnszbbp"/><path class="z9fdvtbdu"/></g>`,
		"fallback": "kineticons:armenian-dram-duotone",
	});
}

export default Component;
