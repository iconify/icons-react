import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gmx1blb2d.css';
import '../../css/g/gy0bku3xi.css';
import '../../css/e/ewuw6dbaa.css';
import '../../css/p/pwb_8olua.css';
import '../../css/q/qbxm_db_c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gmx1blb2d"/><path class="gy0bku3xi"/><path class="ewuw6dbaa"/><path class="pwb_8olua"/><path class="qbxm_db_c"/></g>`,
		"fallback": "fmicon:play-cricle-bulk",
	});
}

export default Component;
