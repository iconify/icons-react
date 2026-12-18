import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/c_1id06np.css';
import '../../css/b/bjhusbbym.css';
import '../../css/b/bly44fbjq.css';
import '../../css/q/qasbajlxq.css';
import '../../css/e/eudjce53i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="c_1id06np"/><path class="bjhusbbym"/><path class="bly44fbjq"/><path class="qasbajlxq"/><path class="eudjce53i"/></g>`,
		"fallback": "kubai-line:headset",
	});
}

export default Component;
