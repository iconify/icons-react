import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rirfmy_4g.css';
import '../../css/h/hpmezjiwm.css';
import '../../css/x/xcja4qb9i.css';
import '../../css/q/q9be_p_mu.css';
import '../../css/z/zgu3-sb9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rirfmy_4g"/><path class="hpmezjiwm"/><path class="xcja4qb9i"/><path class="q9be_p_mu"/><path class="zgu3-sb9z"/></g>`,
		"fallback": "fmicon:firstline-twotone",
	});
}

export default Component;
