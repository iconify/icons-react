import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/trz6y5bde.css';
import '../../css/c/cax1m_7rs.css';
import '../../css/m/mmjy0wr0o.css';
import '../../css/j/j_3q9vb8o.css';
import '../../css/b/b76xuvbhn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="trz6y5bde"/><path class="cax1m_7rs"/><path class="mmjy0wr0o"/><path class="j_3q9vb8o"/><path class="b76xuvbhn"/></g>`,
		"fallback": "matita:beer",
	});
}

export default Component;
