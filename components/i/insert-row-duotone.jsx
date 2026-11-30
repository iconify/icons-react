import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j3gm5rklp.css';
import '../../css/k/ko0bt2g9f.css';
import '../../css/p/p_a0n-5uy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j3gm5rklp"/><path class="ko0bt2g9f"/><path class="j3gm5rklp"/><path class="p_a0n-5uy"/><path class="ko0bt2g9f"/></g>`,
		"fallback": "kineticons:insert-row-duotone",
	});
}

export default Component;
