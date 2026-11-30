import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/z/zsxzjmzrl.css';
import '../../css/o/oq10xbt8x.css';
import '../../css/m/mh0bc12ij.css';
import '../../css/z/zvg3vyivl.css';
import '../../css/y/yc1n9ns-t.css';
import '../../css/h/hieh39bht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="zsxzjmzrl"/><path class="oq10xbt8x"/><path class="mh0bc12ij"/><path class="zvg3vyivl"/><path class="yc1n9ns-t"/><path class="hieh39bht"/></g>`,
		"fallback": "kineticons:medal-duotone",
	});
}

export default Component;
