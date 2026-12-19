import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tz8y9ubbk.css';
import '../../css/b/b5m_2n_0b.css';
import '../../css/e/el5vrdb0r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tz8y9ubbk"/><path class="b5m_2n_0b"/><path class="el5vrdb0r"/></g>`,
		"fallback": "fmicon:danger-bulk",
	});
}

export default Component;
