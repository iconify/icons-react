import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g03wj9bbw.css';
import '../../css/t/tvq9_-j6h.css';
import '../../css/w/wzle0ygvg.css';
import '../../css/k/klhptgbnu.css';
import '../../css/h/hi-flobpp.css';
import '../../css/r/r6qi7rbpj.css';
import '../../css/l/lms2e_ojd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g03wj9bbw"/><circle class="tvq9_-j6h"/><circle class="wzle0ygvg"/><circle class="klhptgbnu"/><circle class="hi-flobpp"/><circle class="r6qi7rbpj"/><circle class="lms2e_ojd"/></g>`,
		"fallback": "nodo:blur",
	});
}

export default Component;
