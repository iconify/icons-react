import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h4uo8lv3n.css';
import '../../css/w/wo3yh-bsz.css';
import '../../css/b/b8zngsbjw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="h4uo8lv3n"/><path class="wo3yh-bsz"/><path class="b8zngsbjw"/></g>`,
		"fallback": "kubai-line:bandage",
	});
}

export default Component;
