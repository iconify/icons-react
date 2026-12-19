import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/plk-kdcwn.css';
import '../../css/b/b7syzvb7b.css';
import '../../css/f/f0fyujk4r.css';
import '../../css/x/xu8dqwb_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="plk-kdcwn"/><path class="b7syzvb7b"/><path class="f0fyujk4r"/><path class="xu8dqwb_v"/></g>`,
		"fallback": "fmicon:electricity-bulk",
	});
}

export default Component;
