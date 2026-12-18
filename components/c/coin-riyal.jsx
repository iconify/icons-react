import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/s/spgnqom7w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><path class="spgnqom7w"/><line x1="13.75" x2="13.75" y1="6.25" y2="17"/><line x1="6.75" x2="17.25" y1="12" y2="9.5"/><line x1="12" x2="17.25" y1="15.25" y2="14"/></g>`,
		"fallback": "nodo:coin-riyal",
	});
}

export default Component;
