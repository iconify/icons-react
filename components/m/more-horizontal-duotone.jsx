import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ab8_6v4rn.css';
import '../../css/w/wx2r4xgne.css';
import '../../css/t/tjd_ths5s.css';
import '../../css/c/cxjf4bc6z.css';
import '../../css/y/yewkh3b9f.css';
import '../../css/l/lss9-8b3l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ab8_6v4rn"/><path class="wx2r4xgne"/><path class="tjd_ths5s"/><path class="cxjf4bc6z"/><path class="yewkh3b9f"/><path class="lss9-8b3l"/></g>`,
		"fallback": "kineticons:more-horizontal-duotone",
	});
}

export default Component;
