import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rzh2cgvok.css';
import '../../css/b/bjnuavsku.css';
import '../../css/g/gwa_t_bbw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rzh2cgvok"/><path class="bjnuavsku"/><line x1="15" x2="20.75" y1="16.5" y2="16.5"/><circle class="gwa_t_bbw"/></g>`,
		"fallback": "nodo:football-helmet",
	});
}

export default Component;
