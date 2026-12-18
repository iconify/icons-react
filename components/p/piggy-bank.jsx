import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qza3pnb7q.css';
import '../../css/z/z84t954fi.css';
import '../../css/w/wpwuphbas.css';
import '../../css/c/cv5o09cuh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qza3pnb7q"/><path class="z84t954fi"/><line x1="9.5" x2="12.5" y1="9.5" y2="9.5"/><circle class="wpwuphbas"/><path class="cv5o09cuh"/></g>`,
		"fallback": "nodo:piggy-bank",
	});
}

export default Component;
