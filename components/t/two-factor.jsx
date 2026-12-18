import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i3a3-qbjf.css';
import '../../css/c/c85yvedji.css';
import '../../css/e/exvpe_b3r.css';
import '../../css/s/s8qtihbhj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i3a3-qbjf"/><rect class="c85yvedji"/><circle class="exvpe_b3r"/><circle class="s8qtihbhj"/><line x1="13.25" x2="13.25" y1="10.25" y2="13.75"/><line x1="15.75" x2="17.75" y1="19" y2="19"/></g>`,
		"fallback": "nodo:two-factor",
	});
}

export default Component;
