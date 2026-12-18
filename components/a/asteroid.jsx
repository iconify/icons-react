import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g9pue1b0t.css';
import '../../css/m/mptcvhd3f.css';
import '../../css/a/a-ev7fboi.css';
import '../../css/b/b4lmv8qeo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g9pue1b0t"/><circle class="mptcvhd3f"/><circle class="a-ev7fboi"/><circle class="b4lmv8qeo"/><line x1="17" x2="20.5" y1="7" y2="3.5"/><line x1="19.25" x2="21.25" y1="10.75" y2="8.75"/><line x1="13.25" x2="15.25" y1="4.75" y2="2.75"/></g>`,
		"fallback": "nodo:asteroid",
	});
}

export default Component;
