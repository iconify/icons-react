import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tyrrkob4j.css';
import '../../css/s/sjuec3byf.css';
import '../../css/i/i86352bqj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="tyrrkob4j"/><line x1="2.5" x2="21.5" y1="19" y2="19"/><path class="sjuec3byf"/><path class="i86352bqj"/></g>`,
		"fallback": "nodo:e-learning",
	});
}

export default Component;
