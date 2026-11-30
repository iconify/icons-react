import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c-kt5bbmg.css';
import '../../css/m/mhfayk9ia.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/e/epmxn1buz.css';
import '../../css/d/d2m-v9k-r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c-kt5bbmg"/><path class="mhfayk9ia"/><path class="boz1ay-3b"/><path class="epmxn1buz"/><path class="d2m-v9k-r"/></g>`,
		"fallback": "kineticons:file-braces-corner-duotone",
	});
}

export default Component;
