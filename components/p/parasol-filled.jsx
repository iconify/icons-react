import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uti-txbvx.css';
import '../../css/w/wzhithb3f.css';
import '../../css/v/v_hwfsbty.css';
import '../../css/w/wj2bk6xwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="uti-txbvx"/><path class="wzhithb3f"/><path class="v_hwfsbty"/><path class="wj2bk6xwk"/></g>`,
		"fallback": "kineticons:parasol-filled",
	});
}

export default Component;
