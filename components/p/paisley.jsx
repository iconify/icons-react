import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zks_122fj.css';
import '../../css/k/k06_o6u8a.css';
import '../../css/g/gnag09bxp.css';
import '../../css/v/v_6oumbep.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zks_122fj"><path class="k06_o6u8a wm-shadow"/><path class="gnag09bxp wm-k"/><path class="v_6oumbep wm-a"/></g>`,
		"fallback": "withicons-brutal:paisley",
	});
}

export default Component;
