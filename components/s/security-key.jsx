import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s977kub5e.css';
import '../../css/j/j8l72mbfx.css';
import '../../css/i/i6idvpl2e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="s977kub5e"/><path class="j8l72mbfx"/><circle class="i6idvpl2e"/><line x1="5.25" x2="5.25" y1="11" y2="13"/></g>`,
		"fallback": "nodo:security-key",
	});
}

export default Component;
