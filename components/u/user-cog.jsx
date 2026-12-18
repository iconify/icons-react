import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yvgc87t_m.css';
import '../../css/l/l4m1kf5ms.css';
import '../../css/r/r1rybqp6g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yvgc87t_m"/><path class="l4m1kf5ms"/><path class="r1rybqp6g"/></g>`,
		"fallback": "kubai-line:user-cog",
	});
}

export default Component;
