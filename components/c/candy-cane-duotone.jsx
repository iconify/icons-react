import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qihl12fdp.css';
import '../../css/l/lr3oizbnq.css';
import '../../css/w/wonyyng6w.css';
import '../../css/e/e9lhrccks.css';
import '../../css/z/zbekpl52i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qihl12fdp"/><path class="lr3oizbnq"/><path class="wonyyng6w"/><path class="e9lhrccks"/><path class="qihl12fdp"/><path class="zbekpl52i"/></g>`,
		"fallback": "kineticons:candy-cane-duotone",
	});
}

export default Component;
