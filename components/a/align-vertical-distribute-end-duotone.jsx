import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c2aa_qliq.css';
import '../../css/r/rhhb8cc0g.css';
import '../../css/c/cjsg0ab2y.css';
import '../../css/n/n9baun0jc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c2aa_qliq"/><path class="rhhb8cc0g"/><path class="c2aa_qliq"/><path class="rhhb8cc0g"/><path class="cjsg0ab2y"/><path class="n9baun0jc"/></g>`,
		"fallback": "kineticons:align-vertical-distribute-end-duotone",
	});
}

export default Component;
