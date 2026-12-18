import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/j/jlv4sjffn.css';
import '../../css/d/dw4juccrw.css';
import '../../css/n/n6y2j3bam.css';
import '../../css/i/i4zc6-wts.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="jlv4sjffn"/><circle class="dw4juccrw"/><line x1="10.75" x2="13.25" y1="9.75" y2="9.75"/><path class="n6y2j3bam"/><path class="i4zc6-wts"/></g>`,
		"fallback": "nodo:nerd",
	});
}

export default Component;
