import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vajax-0mf.css';
import '../../css/x/xqq4_dxup.css';
import '../../css/z/z32_vqafs.css';
import '../../css/i/isegtkbbj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vajax-0mf"/><path class="xqq4_dxup"/><path class="z32_vqafs"/><path class="isegtkbbj"/></g>`,
		"fallback": "kineticons:chart",
	});
}

export default Component;
