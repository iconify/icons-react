import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/ea36u8-1y.css';
import '../../css/b/b5m_2n_0b.css';
import '../../css/e/el5vrdb0r.css';
import '../../css/p/p_ji10baz.css';
import '../../css/i/i6rwitbtt.css';
import '../../css/h/hhnojzbzt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ea36u8-1y"/><path class="b5m_2n_0b"/><path class="el5vrdb0r"/></g><path class="p_ji10baz"/><path class="i6rwitbtt"/><path class="hhnojzbzt"/></g>`,
		"fallback": "fmicon:danger-duotone",
	});
}

export default Component;
