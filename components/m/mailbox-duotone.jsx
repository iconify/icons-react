import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/swq7ocrat.css';
import '../../css/e/e8g9krb0j.css';
import '../../css/z/z901_cbmf.css';
import '../../css/s/swe3-2bcw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="swq7ocrat"/><path class="swq7ocrat"/><path class="e8g9krb0j"/><path class="z901_cbmf"/><path class="swe3-2bcw"/></g>`,
		"fallback": "kineticons:mailbox-duotone",
	});
}

export default Component;
