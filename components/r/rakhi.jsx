import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j5oxkn6vs.css';
import '../../css/h/h_tsn8bxt.css';
import '../../css/u/utz-g4blp.css';
import '../../css/c/cbq35m44r.css';
import '../../css/t/tgrdqe8nc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j5oxkn6vs"/><circle class="h_tsn8bxt wm-s"/><path class="utz-g4blp"/><circle class="cbq35m44r"/><circle class="tgrdqe8nc"/></g>`,
		"fallback": "withicons:rakhi",
	});
}

export default Component;
