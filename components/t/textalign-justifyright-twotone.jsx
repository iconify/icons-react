import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bdpfgcbhf.css';
import '../../css/f/fku5dxfsj.css';
import '../../css/x/xcja4qb9i.css';
import '../../css/q/q9be_p_mu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bdpfgcbhf"/><path class="fku5dxfsj"/><path class="xcja4qb9i"/><path class="q9be_p_mu"/></g>`,
		"fallback": "fmicon:textalign-justifyright-twotone",
	});
}

export default Component;
