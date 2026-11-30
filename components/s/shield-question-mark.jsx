import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/i26qmccye.css';
import '../../css/p/pgyhb7bhy.css';
import '../../css/o/o-t_e_bgx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="i26qmccye"/><path class="pgyhb7bhy"/><path class="o-t_e_bgx"/></g>`,
		"fallback": "kubai-line:shield-question-mark",
	});
}

export default Component;
