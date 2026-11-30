import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/b/b4_je4b7m.css';
import '../../css/t/tplj7v0je.css';
import '../../css/l/la9lihq2w.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGd8uKqekC" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="b4_je4b7m"/></mask></defs><g mask="url(#SVGd8uKqekC)"><path class="tplj7v0je"/></g><path class="la9lihq2w"/></g>`,
		"fallback": "kubai-duotone:bridge",
	});
}

export default Component;
