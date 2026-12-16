import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/u/u3lierbcf.css';
import '../../css/q/q1gxjppio.css';
import '../../css/x/xupe0ib4r.css';
import '../../css/v/v6dsklb5v.css';
import '../../css/m/mc-8snigj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="u3lierbcf wm-deco"/><path class="q1gxjppio wm-deco"/><path class="wm-deco xupe0ib4r"/><path class="v6dsklb5v"/><path class="mc-8snigj"/></g>`,
		"fallback": "withicons:arrow-big-right-blueprint",
	});
}

export default Component;
