import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/izou83f4e.css';
import '../../css/o/ojhb_wbkl.css';
import '../../css/r/rrgabdbqh.css';
import '../../css/l/lz5bzhbjy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="izou83f4e"/><path class="ojhb_wbkl"/><path class="rrgabdbqh"/><path class="lz5bzhbjy"/></g>`,
		"fallback": "kineticons:folder-key",
	});
}

export default Component;
