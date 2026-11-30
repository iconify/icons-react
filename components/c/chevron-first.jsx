import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a9ntfqbwx.css';
import '../../css/c/chfexdi1f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="a9ntfqbwx"/><path class="chfexdi1f"/></g>`,
		"fallback": "kineticons:chevron-first",
	});
}

export default Component;
