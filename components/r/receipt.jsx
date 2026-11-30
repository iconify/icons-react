import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nqdrw-bsa.css';
import '../../css/t/tcjeq1bko.css';
import '../../css/k/kgj-2cc9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nqdrw-bsa"/><path class="tcjeq1bko"/><path class="kgj-2cc9w"/></g>`,
		"fallback": "kineticons:receipt",
	});
}

export default Component;
