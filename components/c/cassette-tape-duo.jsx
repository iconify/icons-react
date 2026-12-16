import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/td00sn06k.css';
import '../../css/x/x7pss7bsx.css';
import '../../css/e/euj49csjz.css';
import '../../css/q/q42wfzg7y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="td00sn06k"/><path class="wm-a x7pss7bsx"/><path class="euj49csjz"/><path class="q42wfzg7y wm-a"/></g>`,
		"fallback": "withicons:cassette-tape-duo",
	});
}

export default Component;
