import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qo87g83lr.css';
import '../../css/z/zmuljubko.css';
import '../../css/h/hhies5bzr.css';
import '../../css/d/de9oyjbod.css';
import '../../css/o/oswzfrtbd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qo87g83lr"/><path class="zmuljubko"/><path class="hhies5bzr"/><path class="de9oyjbod"/><path class="oswzfrtbd"/></g>`,
		"fallback": "kineticons:sticky-note-x-duotone",
	});
}

export default Component;
