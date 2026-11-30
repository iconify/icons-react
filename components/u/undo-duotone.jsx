import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lntmlsbgf.css';
import '../../css/a/al16w2cvh.css';
import '../../css/j/j6tc-lboc.css';
import '../../css/b/bsjwi-_4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lntmlsbgf"/><path class="al16w2cvh"/><path class="j6tc-lboc"/><path class="bsjwi-_4k"/></g>`,
		"fallback": "kineticons:undo-duotone",
	});
}

export default Component;
