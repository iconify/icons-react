import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r5xshmk3d.css';
import '../../css/b/baji9pdkw.css';
import '../../css/l/lwdt7zb5f.css';
import '../../css/g/gs-dve-7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="r5xshmk3d"/><path class="baji9pdkw"/><path class="r5xshmk3d"/><path class="baji9pdkw"/><path class="lwdt7zb5f"/><path class="gs-dve-7u"/></g>`,
		"fallback": "kineticons:align-horizontal-distribute-start-duotone",
	});
}

export default Component;
