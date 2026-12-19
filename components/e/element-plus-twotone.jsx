import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/v/vsf3-37cx.css';
import '../../css/c/cofqi8b4z.css';
import '../../css/p/pp5zg7b4a.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/e/ew014bcqo.css';
import '../../css/p/pqdbmp06n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="vsf3-37cx"/><path class="cofqi8b4z"/><path class="pp5zg7b4a"/><g class="n52mgrb1s"><path class="ew014bcqo"/><path class="pqdbmp06n"/></g></g>`,
		"fallback": "fmicon:element-plus-twotone",
	});
}

export default Component;
