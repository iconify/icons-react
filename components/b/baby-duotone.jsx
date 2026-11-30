import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k8fg3ys9l.css';
import '../../css/h/hgi6subrz.css';
import '../../css/a/aqasmpb8s.css';
import '../../css/s/s38pnvb8x.css';
import '../../css/w/w86mmpmor.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="k8fg3ys9l"/><path class="hgi6subrz"/><path class="aqasmpb8s"/><path class="s38pnvb8x"/><path class="w86mmpmor"/></g>`,
		"fallback": "kineticons:baby-duotone",
	});
}

export default Component;
