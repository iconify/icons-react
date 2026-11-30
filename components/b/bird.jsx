import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/komq-zect.css';
import '../../css/e/eyg4n-bdv.css';
import '../../css/g/gnbuuwbua.css';
import '../../css/f/fy6zvh53h.css';
import '../../css/c/c-mhwcb_t.css';
import '../../css/d/dq1kyjuju.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="komq-zect"/><path class="eyg4n-bdv"/><path class="gnbuuwbua"/><path class="fy6zvh53h"/><path class="c-mhwcb_t"/><path class="dq1kyjuju"/></g>`,
		"fallback": "kineticons:bird",
	});
}

export default Component;
