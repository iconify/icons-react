import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g4ylxhs_s.css';
import '../../css/r/rnxn9db_o.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/q/q8f-5wbai.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="g4ylxhs_s"/><path class="rnxn9db_o"/><path class="boz1ay-3b"/><path class="q8f-5wbai"/></g>`,
		"fallback": "kineticons:file-audio-duotone",
	});
}

export default Component;
