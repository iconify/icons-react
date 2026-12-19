import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b5m_2n_0b.css';
import '../../css/e/el5vrdb0r.css';
import '../../css/m/mm675rbno.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="b5m_2n_0b"/><path class="el5vrdb0r"/><path class="mm675rbno"/></g>`,
		"fallback": "fmicon:danger-outline",
	});
}

export default Component;
