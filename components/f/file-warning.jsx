import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h3m9wnc9p.css';
import '../../css/g/g4vb9328x.css';
import '../../css/q/qwyk6tb3w.css';
import '../../css/e/e7n9qybkr.css';
import '../../css/e/eqc9nybot.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGau4PjdVX" clipPathUnits="userSpaceOnUse"><path class="h3m9wnc9p"/></clipPath></defs><path class="g4vb9328x"/><g clip-path="url(#SVGau4PjdVX)"><path class="qwyk6tb3w"/></g><path class="e7n9qybkr"/><path class="eqc9nybot"/></g>`,
		"fallback": "kubai-duotone:file-warning",
	});
}

export default Component;
