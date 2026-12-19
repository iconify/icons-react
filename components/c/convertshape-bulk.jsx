import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lojr_cb1k.css';
import '../../css/a/ak2qdnkuz.css';
import '../../css/n/no8alkdck.css';
import '../../css/v/v15l1cfpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lojr_cb1k"/><path class="ak2qdnkuz"/><path class="no8alkdck"/><path class="v15l1cfpy"/></g>`,
		"fallback": "fmicon:convertshape-bulk",
	});
}

export default Component;
