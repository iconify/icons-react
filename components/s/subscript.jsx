import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z77zewv6g.css';
import '../../css/v/v7ly42b6b.css';
import '../../css/c/cyjaxsg7q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z77zewv6g"/><path class="v7ly42b6b"/><path class="cyjaxsg7q"/></g>`,
		"fallback": "kineticons:subscript",
	});
}

export default Component;
