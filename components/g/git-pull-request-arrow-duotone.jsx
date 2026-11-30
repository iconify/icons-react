import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/h/hwf573-1v.css';
import '../../css/z/zix66fb7i.css';
import '../../css/k/kk2h1dnjo.css';
import '../../css/w/w1lpoccej.css';
import '../../css/q/qy6s686ad.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="hwf573-1v"/><path class="zix66fb7i"/><path class="kk2h1dnjo"/><path class="w1lpoccej"/><path class="qy6s686ad"/></g>`,
		"fallback": "kineticons:git-pull-request-arrow-duotone",
	});
}

export default Component;
