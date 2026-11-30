import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oa9drw0if.css';
import '../../css/n/n97ntmbzx.css';
import '../../css/f/fpqamhwgg.css';
import '../../css/z/z_nvdnbwa.css';
import '../../css/g/gq9resb7u.css';
import '../../css/s/s1x6cxbhc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oa9drw0if"/><path class="n97ntmbzx"/><path class="fpqamhwgg"/><path class="n97ntmbzx"/><path class="z_nvdnbwa"/><path class="gq9resb7u"/><path class="s1x6cxbhc"/></g>`,
		"fallback": "kineticons:package-pen-duotone",
	});
}

export default Component;
